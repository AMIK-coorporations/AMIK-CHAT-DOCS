from rembg import remove
from PIL import Image
import numpy as np
from skimage import measure
import io
import os
import sys

# Usage: python process_favicon_v2.py

input_path = 'public/logo.png'
output_path = 'public/favicon.png'
large_output_path = 'public/favicon-large.png'

# Color thresholds for "Green"
# Adjust these based on the actual logo green
GREEN_THRESHOLD_G = 100
GREEN_DIFF = 20 # G must be this much greater than R and B

def is_green(r, g, b):
    return g > GREEN_THRESHOLD_G and g > r + GREEN_DIFF and g > b + GREEN_DIFF

def process():
    if not os.path.exists(input_path):
        print(f"Error: {input_path} not found.")
        sys.exit(1)

    print(f"Reading {input_path}...")
    with open(input_path, 'rb') as i:
        input_image_bytes = i.read()
    
    # 1. Remove Background first to get transparent PNG
    print("Removing background...")
    output_image_bytes = remove(input_image_bytes)
    img = Image.open(io.BytesIO(output_image_bytes)).convert("RGBA")
    
    # 2. Analyze for Green Border
    print("Analyzing for green border...")
    data = np.array(img)
    r, g, b, a = data[:,:,0], data[:,:,1], data[:,:,2], data[:,:,3]
    
    # Identify Green Pixels
    # Mask of green pixels
    green_mask = (g > GREEN_THRESHOLD_G) & (g > r + GREEN_DIFF) & (g > b + GREEN_DIFF) & (a > 0)
    
    # Identify Transparent Pixels (Background)
    # strictly transparent or very low alpha
    bg_mask = (a < 10)
    
    # We use connected components on the green mask
    # and see which component touches the background (or image edge)
    
    labels = measure.label(green_mask, connectivity=2)
    
    # Find which labels are adjacent to background
    # We can dilate the background mask and see which labels overlap
    # OR simply iterate edges.
    
    # Efficient way: Check green pixels that have a neighbor in bg_mask
    # But we want the WHOLE connected component of green that touches background, not just the edge pixels.
    
    # Get labels present at the boundaries of the image?
    # rembg might leave some margin. The background is transparent.
    
    # Let's find neighbors of background
    from scipy.ndimage import binary_dilation
    
    # Dilate background mask by 1 pixel
    bg_dilated = binary_dilation(bg_mask)
    
    # Find labels that overlap with dilated background (i.e., touch background)
    touching_labels = np.unique(labels[bg_dilated & (labels > 0)])
    
    print(f"Found {len(touching_labels)} green components touching background.")
    
    # Turn these components White
    for label_id in touching_labels:
        # data[labels == label_id] = [255, 255, 255, 255] # Make White
        # OR Make Transparent? "Remove this green line"
        # If we make it transparent, we erode the shape.
        # If we make it white, we flatten the shape.
        # Let's make it White as a safer bet to preserve size, but maybe Transparent is what "remove" means.
        # User circled the line. If I delete it, the bubble gets smaller.
        # Let's try turning it White first.
        
        # Actually, let's look at the "inner" boundary of this green line.
        # It touches White pixels of the bubble.
        # If we turn it white, it merges.
        
        # Determine strict white color for replacement
        target_color = [255, 255, 255, 255]
        
        # Apply replacement
        mask = (labels == label_id)
        data[mask] = target_color

    # Reconstruct Image
    img_processed = Image.fromarray(data)
    
    # Save Large
    img_processed.save(large_output_path)
    print(f"Saved large processed image to {large_output_path}")

    # Resize for Favicon
    img_small = img_processed.resize((64, 64), Image.Resampling.LANCZOS)
    img_small.save(output_path)
    print(f"Saved favicon to {output_path}")

if __name__ == "__main__":
    try:
        process()
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
