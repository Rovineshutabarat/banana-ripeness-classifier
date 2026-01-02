import cv2


class Augment:
    def __init__(self):
        pass

    @staticmethod
    def transform(image):
        images = []

        images.append(image)
        # images.append(cv2.flip(image, 1))
        images.append(cv2.flip(image, 0))

        # for angle in [90, 180, 270]:
        #     (h, w) = image.shape[:2]
        #     M = cv2.getRotationMatrix2D((w // 2, h // 2), angle, 1)
        #     rotated = cv2.warpAffine(image, M, (w, h))
        #     images.append(rotated)
        #
        # for factor in [0.5, 1.5]:
        #     bright = cv2.convertScaleAbs(image, alpha=factor, beta=0)
        #     images.append(bright)

        return images