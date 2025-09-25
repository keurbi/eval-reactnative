import React from "react";
import { View, Text } from "react-native";

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<
  React.PropsWithChildren,
  State
> {
  state: State = { hasError: false };
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }
  componentDidCatch(error: Error, info: any) {
    console.error("UI error", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, padding: 24, backgroundColor: "#fff" }}>
          <Text style={{ fontWeight: "600", fontSize: 18, marginBottom: 12 }}>
            Erreur interface
          </Text>
          <Text style={{ color: "#b00", marginBottom: 8 }}>
            {this.state.error?.message}
          </Text>
          <Text style={{ fontSize: 12, color: "#666" }}>
            Consulte la console du navigateur pour plus de détails.
          </Text>
        </View>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
