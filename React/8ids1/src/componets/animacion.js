import axios from 'axios';
import './animacion.css';
import React, { useEffect, useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
// animacion.js
export const mostrarAnimacionCarga = () => {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'loading-overlay';
    loadingOverlay.style.position = 'fixed';
    loadingOverlay.style.top = '0';
    loadingOverlay.style.left = '0';
    loadingOverlay.style.width = '100%';
    loadingOverlay.style.height = '100%';
    loadingOverlay.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
    loadingOverlay.style.display = 'flex';
    loadingOverlay.style.alignItems = 'center';
    loadingOverlay.style.justifyContent = 'center';
    loadingOverlay.style.zIndex = '9999';
  
    const loadingSpinner = document.createElement('div');
    loadingSpinner.className = 'spinner';
  
    loadingOverlay.appendChild(loadingSpinner);
    document.body.appendChild(loadingOverlay);
  };
  
  export const ocultarAnimacionCarga = () => {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
      document.body.removeChild(loadingOverlay);
    }
  };
  