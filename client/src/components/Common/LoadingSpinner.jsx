import React, { useState, useContext, useEffect, useCallback } from 'react';
import styles from '../../styles/components/Common/LoadingSpinnerStyles';

export default
function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div style={styles.spinnerContainer}>
      <div style={styles.spinner}></div>
      <p>{message}</p>
    </div>
  );
}