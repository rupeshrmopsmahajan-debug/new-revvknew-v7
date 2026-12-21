'use client';

import { Component, useDeferredValue } from 'react';

import { BlockRenderer } from '@/components/servicePages/blocks';

class PreviewBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prev) {
    // Try again whenever the JSON changes
    if (prev.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <p role="alert" className="p-6 text-sm text-destructive">
          This data can’t be rendered: {this.state.error.message}
        </p>
      );
    }
    return this.props.children;
  }
}

export function BlockPreview({ blockKey, text }) {
  // Deferred, so typing in the editor stays smooth
  const deferred = useDeferredValue(text);

  let data;
  try {
    data = JSON.parse(deferred);
  } catch {
    return <p className="p-6 text-sm text-muted-foreground">Fix the JSON to see the preview.</p>;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return <p className="p-6 text-sm text-muted-foreground">Data must be a JSON object.</p>;
  }

  return (
    <PreviewBoundary resetKey={deferred}>
      <BlockRenderer block={{ key: blockKey, data }} />
    </PreviewBoundary>
  );
}
