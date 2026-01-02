# Banana Ripeness Classifier

A web application for classifying banana ripeness using machine learning. Upload an image of a banana and get predictions on whether it's underripe, ripe, or overripe.

<p align="center">
  <img src="client/public/preview.png" width="600" height="500" alt="Preview Aplikasi">
</p>

## Features

- Image upload interface
- Real-time banana ripeness classification
- Responsive web UI
- Machine learning model trained on banana images

## Tech Stack

### Frontend

- **Next.js** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Component library
- **Lucide React** - Icons

### Backend

- **FastAPI** - Python web framework
- **OpenCV** - Image processing
- **scikit-learn** - Machine learning
- **joblib** - Model serialization

## Installation

### Prerequisites

- Node.js (for frontend)
- Python 3.8+ (for backend)
- pnpm (package manager)

### Frontend Setup

1. Navigate to the client directory:

   ```bash
   cd client
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

The frontend will be available at `http://localhost:3000`.

### Backend Setup

1. Navigate to the server directory:

   ```bash
   cd server
   ```

2. Install Python dependencies:

   ```bash
   pip install fastapi opencv-python scikit-learn joblib python-multipart
   ```

3. Ensure the trained model `models/model.pkl` exists.

4. Start the server:
   ```bash
   fastapi dev main.py
   ```

The backend will be available at `http://localhost:8000`.

## Usage

1. Start both the frontend and backend servers as described above.
2. Open the frontend in your browser.
3. Upload an image of a banana.
4. View the ripeness classification result.

## Project Structure

```
.
├── client/                 # Next.js frontend
│   ├── app/               # Next.js app directory
│   ├── components/        # React components
│   ├── lib/               # Utility functions
│   └── public/            # Static assets
├── server/                 # FastAPI backend
│   ├── main.py            # Main API server
│   ├── models/            # ML models and notebooks
│   │   ├── assets/        # Datasets
│   │   └── preprocessing/ # Image preprocessing scripts
│   └── __pycache__/       # Python cache
└── README.md              # This file
```

## Model Details

The classification model uses color-based features extracted from HSV color space:

- Color histogram features
- Brownness index calculation

Trained on a dataset with three classes:

- Kurang Matang (Underripe)
- Matang (Ripe)
- Terlalu Matang (Overripe)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the [MIT License](LICENSE).
