import React, { useState, useContext, useEffect, useCallback } from 'react';
import styles from '../../styles/components/Common/ErrorMessageStyles';
// ErrorMessage.jsx - Component to display error messages
export default
function ErrorMessage({ message, onDismiss }) {
  return (
    <div style={styles.errorAlert}>
      <span>❌ {message}</span>
      {onDismiss && (
        <button onClick={onDismiss} style={styles.dismissBtn}>✕</button>
      )}
    </div>
  );
}