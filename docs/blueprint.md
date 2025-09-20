# **App Name**: CemenTAI Dashboard

## Core Features:

- Data Ingestion: Ingest sensor data from the IoT Publisher and store it in BigQuery using a Cloud Function.
- Predictive Maintenance Training: Train a predictive maintenance model using Vertex AI with historical data. Model determines probability of failure.
- Scoring Service: Score incoming sensor data using the trained model to predict failure risk, using a tool that compares a risk calculation against a defined threshold to alert.
- Alert Service: Monitor sensor data for anomalies based on rules and ML predictions and generate alerts, publishing them to BigQuery and Firestore.
- Real-time Alerts: Display real-time alerts in the Firebase dashboard.
- Sensor Data Visualization: Visualize sensor data trends, like temperature and vibration, in the dashboard, fetched from BigQuery.
- Failure Risk Indication: Present the failure risk scores provided by the ML model for each sensor.

## Style Guidelines:

- Primary color: Deep indigo (#3F51B5) to convey trust, reliability, and technical prowess in line with the industry focus. The tone is professional, without being generic.
- Background color: Very light gray (#F5F5F5), for a clean and modern appearance. 
- Accent color: A vibrant orange (#FF9800) will be used sparingly to highlight key interactive elements and critical alerts.
- Body font: 'PT Sans', a humanist sans-serif font that offers a blend of modern aesthetics with slight warmth, ensuring readability and a friendly user experience, and 'Space Grotesk' sans-serif font for titles.
- Code font: 'Source Code Pro' for any inline code snippets in the UI.
- Use consistent and clear icons to represent different sensor types, alert severities, and dashboard actions. Use a flat design style for a modern look.
- A clean, modular layout will organize alerts and sensor data, ensuring an intuitive user experience and quick access to critical information.