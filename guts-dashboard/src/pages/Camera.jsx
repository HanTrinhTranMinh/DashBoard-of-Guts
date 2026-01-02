import '../styles/Camera.css';
import CameraCard from '../components/CameraCard';
import { CameraModel } from '../model/camera';
import axios from 'axios';
import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';

function Camera() {

  const [camera, setCamera] = useState([]);
  emailjs.init('armCp4DkEYj6ncEkx');
  const sendAlertEmail = async (cam) => {
    try {
      const uniqueImageUrl =
      `${cam.anomalyImageUrl}?t=${Date.now()}`;
      console.log(cam.anomalyImageUrl);
      await emailjs.send(
        'service_e0iz1bd',      // Service ID
        'template_dv68cq7',     // Template ID
        {
          device_id: cam.deviceid,
          time: cam.captureAt,
          image_url: uniqueImageUrl,
          message: 'Hydrogen leak detected!',
        },
        'armCp4DkEYj6ncEkx'     // Public key
      );

      console.log('Alert email sent!');
    } catch (err) {
      console.error('Email send failed:', err);
    }
  };

  const reload = () => {
    setTimeout(() => {
      window.location.reload();
    }, 10);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // eslint-disable-next-line jsx-a11y/img-redundant-alt
        const [resNormal, resAnomaly] = await Promise.all([
          axios.get("https://h2-api-z7sq.onrender.com/api/thermalimage/latest?deviceId=camcuakhai"),
          axios.get("https://h2-api-z7sq.onrender.com/api/thermalimage/latest?deviceId=camcuakhai_ano")
        ]);

        const cam = new CameraModel({
          id: resNormal.data.id,
          deviceid: resNormal.data.deviceId,
          captureAt: resNormal.data.timestamp,
          imageUrl: resNormal.data.imageUrl,
          anomalyImageUrl: resAnomaly.data.imageUrl,
        });

        if (resNormal.data.deviceId === 'camcuakhai_ano') {
          await sendAlertEmail(cam);
          reload();
        }

        setCamera([cam]);
      } catch (err) {
        console.error("Cannot connect to server:", err);
      }
    };

      fetchData();
    }, []);


  const list = camera.map((camera) => {
    return (
      <CameraCard key={camera.id} camera={camera} />
    )
  })

  return (
    <div id="overview" className="page active">
        <div className="page-header">
            <h1 className="page-title">Camera Monitoring</h1>
            <p className="page-subtitle">View images from camera</p>
        </div>
        <div className="camera-grid">
          {list}
        </div>
    </div>
  );
}

export default Camera;