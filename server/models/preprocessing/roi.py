import cv2
import numpy as np

class Roi:
    def __init__(self, x=None, y=None, width=None, height=None):
        self.x = x
        self.y = y
        self.width = width
        self.height = height

    @staticmethod
    def get_color_range(level):
        if level == "Kurang Matang":
            lower = np.array([35, 40, 40])
            upper = np.array([85, 255, 255])
        elif level == "Matang":
            lower = np.array([20, 100, 100])
            upper = np.array([35, 255, 255])
        elif level == "Terlalu Matang":
            lower = np.array([5, 50, 20])
            upper = np.array([20, 255, 200])
        else:
            raise ValueError("Invalid level")
        return lower, upper

    @staticmethod
    def apply_roi(image, level):
        hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
        lower, upper = Roi.get_color_range(level)
        mask = cv2.inRange(hsv, lower, upper)
        contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

        if len(contours) == 0:
            return None, None

        contour = max(contours, key=cv2.contourArea)
        x, y, w, h = cv2.boundingRect(contour)
        roi_image = image[y:y+h, x:x+w]

        roi_box = Roi(x, y, w, h)
        return roi_image, roi_box

