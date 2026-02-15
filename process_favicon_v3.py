from rembg import remove
from PIL import Image
import numpy as np
from skimage import measure
import io
import os
import sys

# Usage: python process_favicon_v3.py

input_path = 'public/logo.png'
output_path = 'public/favicon.png'
large_output_path = 'public/favicon-large.png'

# Color thresholds for "Green"
GREEN_THRESHOLD_G = 100
GREEN_DIFF = 20

def process():
    if not os.path.exists(input_path):
        print(f"Error: {input_path} not found.")
        sys.exit(1)

    print(f"Reading {input_path}...")
    with open(input_path, 'rb') as i:
        input_image_bytes = i.read()
    
    print("Removing background...")
    output_image_bytes = remove(input_image_bytes)
    img = Image.open(io.BytesIO(output_image_bytes)).convert("RGBA")
    
    data = np.array(img)
    rows, cols = data.shape[:2]
    cx, cy = cols // 2, rows // 2
    
    # 1. Detect Green Pixels
    r, g, b, a = data[:,:,0], data[:,:,1], data[:,:,2], data[:,:,3]
    green_mask = (g > GREEN_THRESHOLD_G) & (g > r + GREEN_DIFF) & (g > b + GREEN_DIFF) & (a > 0)
    
    # 2. Label Connected Components
    labels = measure.label(green_mask, connectivity=2)
    regions = measure.regionprops(labels)
    
    print(f"Found {len(regions)} green components.")
    
    # 3. Filter Components
    # We want to KEEP the "Book" (Central, Dense)
    # We want to REMOVE the "Lines" (Peripheral, Thin)
    
    # Strategy: Keep components whose centroid is within a central radius
    # The book should be dead center. The lines are offset.
    
    keep_radius_sq = (min(rows, cols) * 0.35) ** 2  # Keep things within 35% radius of center
    
    white_color = [255, 255, 255, 255]
    
    for props in regions:
        # Calculate distance from center
        y0, x0 = props.centroid
        dist_sq = (x0 - cx) ** 2 + (y0 - cy) ** 2
        
        is_central = dist_sq < keep_radius_sq
        
        # Also check touching background (Outer Border) - re-implementing V2 logic here implicitly
        # Actually, let's just use the centrality heuristic.
        # The "Outer Border" is definitely far from center (its centroid might be central, but its pixels are far?)
        # Centroid of a Ring is in the center... so centroid alone is risky for a ring.
        # But the Ring has a "hole" in the middle.
        
        # Let's check if the component HAS pixels in the very center?
        # The Book covers the center. The Ring does not.
        # Check if the component's bbox includes the center pixel AND the center pixel is actually ON in the mask?
        
        # Robust Heuristic:
        # If component overlaps with the "Central Box" (e.g. 10x10 box in middle) -> Keep.
        # Else -> Remove.
        
        central_box_half_size = min(rows, cols) // 10
        min_r, min_c, max_r, max_c = props.bbox
        
        # Check overlap with center pixel
        overlaps_center = (min_r <= cy < max_r) and (min_c <= cx < max_c)
        
        # AND check if the component actually has mass in the center 20%
        # Let's just trust that the "Line" the user wants removed is OFF-CENTER.
        # The user image showed a line on the LEFT.
        
        if overlaps_center:
            print(f"Keeping component {props.label} (Overlaps Center). Area: {props.area}")
            # Identify if it's the "Ring" (Outer border). The Ring overlaps center (its bbox does) but has a hole.
            # Does the ring mask include the center pixel?
            # labels[cy, cx] == props.label?
            
            if labels[cy, cx] == props.label:
                 print("  - Component covers geometric center -> Likely the Book.")
                 # Keep it green.
                 pass
            else:
                 print("  - Component overlaps center bbox but DOES NOT cover center pixel -> Likely surrounding Ring/Arc.")
                 # This is likely the outer bubbles or the line between.
                 # Turn to White.
                 print("  -> Converting to WHITE.")
                 mask = (labels == props.label)
                 data[mask] = white_color
                 
        else:
            print(f"Removing component {props.label} (Off-center). Area: {props.area}")
            # Turn to White
            mask = (labels == props.label)
            data[mask] = white_color

    # Reconstruct
    img_processed = Image.fromarray(data)
    img_processed.save(large_output_path)
    
    img_small = img_processed.resize((64, 64), Image.Resampling.LANCZOS)
    img_small.save(output_path)
    print(f"Done. Saved to {output_path}")

if __name__ == "__main__":
    process()
