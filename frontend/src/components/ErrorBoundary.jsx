import { Component } from 'react';

/* If a page crashes, show a message there instead of a blank screen.
   React only supports this as a class component. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('Chupuni page crashed:', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="crash" role="alert">
        <p className="crash-title">This page hit a bug.</p>
        <p>Your saved scores and notes are safe. Reload to try again.</p>
        <button type="button" onClick={() => window.location.reload()}>Reload</button>
      </div>
    );
  }
}
