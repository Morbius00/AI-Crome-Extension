from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, filename):
    # Create image with gradient-like background
    img = Image.new('RGBA', (size, size), (99, 102, 241, 255))
    draw = ImageDraw.Draw(img)
    
    # Draw rounded rectangle effect
    for i in range(size//8):
        alpha = int(255 * (1 - i/(size//8)))
        draw.rectangle([i, i, size-i-1, size-i-1], 
                      outline=(139, 92, 246, alpha))
    
    # Draw "AI" text
    font_size = size // 2
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", font_size)
    except:
        font = ImageFont.load_default()
    
    text = "AI"
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    position = ((size - text_width) // 2, (size - text_height) // 2 - size//10)
    draw.text(position, text, fill='white', font=font)
    
    # Draw small circle
    circle_radius = size // 16
    circle_pos = (size * 3 // 4, size // 4)
    draw.ellipse([circle_pos[0] - circle_radius, circle_pos[1] - circle_radius,
                  circle_pos[0] + circle_radius, circle_pos[1] + circle_radius],
                 fill='white')
    
    img.save(filename)
    print(f"Created {filename}")

# Create icons directory
os.makedirs('/home/claude/chrome-ai-scanner-extension/public/icons', exist_ok=True)

# Create icons in different sizes
create_icon(16, '/home/claude/chrome-ai-scanner-extension/public/icons/icon16.png')
create_icon(48, '/home/claude/chrome-ai-scanner-extension/public/icons/icon48.png')
create_icon(128, '/home/claude/chrome-ai-scanner-extension/public/icons/icon128.png')

print("All icons created successfully!")
