# Prueba Tecnica Zascitas

Read [](file:///c%3A/Users/alseg/codeProjects/react-native/RNBasics/package.json)

# Here are the instructions to include in the README:
### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/client) app installed on your physical device **or** an Android/iOS emulator running locally

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Alsegurarp/pruebaTecnicaZascita.git
   cd pruebaTecnicaZascita
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Running the app

**Start the development server:**
```bash
npx expo start --clear
```

Then choose how to run it:

| Option | Command | Requirement |
|---|---|---|
| Physical device | Scan QR code with Expo Go | Expo Go app installed |
| Android emulator | Press `a` in terminal | Android Studio + emulator |
| iOS simulator | Press `i` in terminal | macOS + Xcode |

### Project Structure

```
app/
  _layout.jsx   # Root navigation layout (Stack navigator)
  index.jsx     # Landing screen
  home.jsx      # Lista de productos (fetch y barra de busqueda)
components/
  Card.jsx      # Product card component
  ModalCard.jsx # Product detail modal
services/
  apiGetElements.js  # Declaracion del fetching function a la API
```

### Tech Stack

- **React Native** with **Expo**
- **Expo Router** — file-based routing
- **NativeWind** — Tailwind CSS for React Native
- **Fake Store API** — `https://fakestoreapi.com/products`
