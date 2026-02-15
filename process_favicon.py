from rembg import remove, new_session
from PIL import Image
import io
import os
import sys

# Usage: python process_favicon.py

input_path = 'public/logo.png'
output_path = 'public/favicon.png'

if not os.path.exists(input_path):
    print(f"Error: {input_path} not found.")
    sys.exit(1)

print(f"Processing {input_path} with rembg (u2net)...")
print("Note: First run may take time to download the model (~170MB).")

try:
    with open(input_path, 'rb') as i:
        input_image = i.read()
        
    # Create a session to potentially configure model
    # default is u2net which is good. 'isnet-general-use' is also good.
    # We stick to default for now.
    
    output_image = remove(input_image)

    # Resize to 64x64
    img = Image.open(io.BytesIO(output_image))
    
    # Save as high quality PNG
    img.save(output_path, "PNG")
    
    # Also save a larger version for inspection if needed
    img_large = Image.open(io.BytesIO(output_image))
    img_large.save("public/favicon-large.png", "PNG")

    print(f"Success: Created {output_path}")

except Exception as e:
    print(f"Error processing image: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
