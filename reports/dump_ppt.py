from pptx import Presentation
import sys

def dump_ppt(filename):
    print(f"--- {filename} ---")
    try:
        prs = Presentation(filename)
        for i, slide in enumerate(prs.slides):
            print(f"Slide {i+1}:")
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    print(f"  - {shape.text.encode('utf-8')}")
    except Exception as e:
        print(f"Error reading {filename}: {e}")

dump_ppt(sys.argv[1])
dump_ppt(sys.argv[2])
