# VoiceRide - Voice-Controlled Ride Booking with IoT Emergency System

## 🚗 Project Overview
A voice-controlled ride booking application with integrated IoT emergency system.

## 🎯 Features
- 🎤 Voice-controlled booking (Car/Auto/Bike)
- 📍 GPS location tracking
- 🚨 SOS emergency system
- 📱 SMS alerts to emergency contacts
- 💳 Voice-based payment
- ⭐ Voice feedback system

## 🛠️ Technology Stack
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express, WebSocket
- **IoT Hardware**: NodeMCU, GPS, GSM
- **Voice**: Web Speech API
- **Real-time**: WebSocket

## 📋 Hardware Requirements
- NodeMCU/ESP8266
- GPS Module (NEO-6M)
- GSM Module (SIM800L)
- Buzzer
- Jumper wires

## 🔧 Software Setup
```bash
# Clone repository
git clone [your-repo]

# Install dependencies
npm install express ws

# Run server
node server.js

# Access application
http://localhost:3000