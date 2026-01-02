import cv2

class Resize:
    def __init__(self):
        pass

    @staticmethod
    def transform(image, target_width=864):
        height, width = image.shape[:2]
        aspect_ratio = width / height
        new_width = target_width
        new_height = int(target_width / aspect_ratio)
        resized_image = cv2.resize(image, (new_width, new_height), interpolation=cv2.INTER_LINEAR)
        return new_width, new_height, resized_image
