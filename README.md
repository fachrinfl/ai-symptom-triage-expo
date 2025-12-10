# AI Symptom Triage Mobile App

A React Native mobile application built with Expo for AI-powered symptom triage assessment. The app guides users through an adaptive questioning process to assess their symptoms and provide risk-level recommendations.

## Features

- **Welcome Screen**: Introduction to the triage process
- **Basic Information Collection**: Age, gender, and main symptom input
- **Adaptive Questioning**: AI-powered questions that adapt based on responses
- **Risk Assessment**: Real-time risk level assessment (low/medium/high) with confidence scores
- **Results Display**: Comprehensive triage results with explanations
- **Backend Integration**: Fully integrated with FastAPI backend

## Tech Stack

- **Expo SDK 54** - React Native framework
- **React 19** - UI library
- **Expo Router** - File-based routing
- **TypeScript** - Type-safe development
- **NativeWind v4** - Tailwind CSS for React Native
- **Lucide React Native** - Icon library
- **React Native Reanimated** - Animations
- **React Context** - State management for triage flow

## Get Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
```

### 3. Run on Device/Simulator

#### For iOS:

```bash
npm run run:ios
```

#### For Android:

```bash
npm run run:android
```

**Note:** For real device deployment, see [DEVICE_SETUP.md](./DEVICE_SETUP.md) for detailed instructions.

## Project Structure

```
mobile-app/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root layout
│   ├── index.tsx           # Welcome screen
│   ├── basic-info.tsx      # Basic information input
│   ├── questions.tsx       # Adaptive questions screen
│   └── result.tsx          # Triage results screen
├── src/
│   ├── features/
│   │   └── triage/         # Triage feature module
│   │       ├── components/ # Triage-specific components
│   │       │   ├── ProgressIndicator.tsx
│   │       │   ├── QuestionCard.tsx
│   │       │   ├── RiskSummaryCard.tsx
│   │       │   ├── StepIndicator.tsx
│   │       │   └── TriageHeader.tsx
│   │       ├── context/    # React context
│   │       │   └── TriageContext.tsx
│   │       ├── hooks/      # Custom hooks
│   │       │   └── useTriageFlow.ts
│   │       └── types/      # TypeScript types
│   │           └── triage.ts
│   ├── components/
│   │   ├── common/         # Reusable UI components
│   │   │   ├── AppButton.tsx
│   │   │   ├── AppCard.tsx
│   │   │   ├── AppTextInput.tsx
│   │   │   └── Tag.tsx
│   │   └── layout/        # Layout components
│   │       └── ScreenContainer.tsx
│   └── lib/
│       ├── api/           # API integration
│       │   ├── triageApi.ts      # Raw API calls
│       │   └── triageService.ts  # Service layer
│       └── config/        # Configuration
│           └── api.ts     # API configuration
└── assets/                # Images and static assets
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run run:ios` - Build and run on iOS device/simulator
- `npm run run:android` - Build and run on Android device/emulator
- `npm run prebuild` - Generate native iOS/Android projects
- `npm run lint` - Run ESLint

## API Configuration

The app is fully integrated with the FastAPI backend. Configure the backend URL:

1. Create a `.env` file in the `mobile-app` directory:

```env
EXPO_PUBLIC_API_URL=http://localhost:8000
```

2. For physical devices, use your computer's IP address:

```env
EXPO_PUBLIC_API_URL=http://192.168.0.219:8000
```

3. For Android emulator, use:

```env
EXPO_PUBLIC_API_URL=http://10.0.2.2:8000
```

4. For iOS simulator, use:

```env
EXPO_PUBLIC_API_URL=http://localhost:8000
```

### API Endpoints Used

- `POST /api/triage/start` - Start a new triage session
- `POST /api/triage/next-question` - Submit answer and get next question
- `GET /api/triage/result?session_id={uuid}` - Get triage result

## Development

This project uses:

- **Feature-first architecture** - Organized by business domain
- **TypeScript** - Strict type checking enabled
- **NativeWind v4** - Utility-first styling with Tailwind CSS
- **React Context** - State management for triage flow
- **Expo Router** - File-based routing system

### Architecture

- **Screens**: Located in `app/` directory using Expo Router
- **Components**: Reusable UI components in `src/components/`
- **Features**: Business logic organized by domain in `src/features/`
- **API Layer**: Service abstraction in `src/lib/api/`
- **State Management**: React Context for triage flow state

You can start developing by editing files in the **app** and **src** directories.

## User Flow

1. **Welcome Screen** (`/`): Introduction and start button
2. **Basic Information** (`/basic-info`): Collect age, gender, and main symptom
3. **Questions** (`/questions`): Adaptive questioning based on AI assessment
4. **Results** (`/result`): Display risk level, confidence score, and explanations

## Key Components

### TriageContext

- Manages global triage state
- Handles session ID, questions, answers, and results
- Provides methods: `startTriage`, `submitBasicInfo`, `submitAnswer`, `resetTriage`

### useTriageFlow Hook

- Handles triage flow logic
- Manages API calls to backend
- Updates state based on responses

### API Service Layer

- `triageService`: High-level service abstraction
- `triageApi`: Raw API calls to FastAPI backend
- Handles data transformation (snake_case to camelCase)

## Troubleshooting

### Connection Issues

- Ensure backend is running on the specified port
- Check network connectivity (same network for physical devices)
- Verify CORS settings on backend allow your device origin
- For Android emulator, use `10.0.2.2` instead of `localhost`

### Build Issues

- Run `npm run prebuild` to regenerate native projects
- Clear cache: `expo start -c`
- For iOS: `cd ios && pod install`

## Notes

- The app requires a running FastAPI backend
- All triage sessions are stored in the backend database
- Questions are generated dynamically by OpenAI based on symptoms
- Risk assessment happens in real-time as questions are answered
- The app uses React Context for state management (no external state library)

## Learn More

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals and advanced topics
- [Expo Router](https://docs.expo.dev/router/introduction/): File-based routing
- [NativeWind](https://www.nativewind.dev/): Tailwind CSS for React Native
- [React Native](https://reactnative.dev/): React Native documentation
