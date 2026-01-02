import '../styles/Sensor.css';
import { useEffect, useState } from 'react';
import { SensorModel } from '../model/sensor';
import SensorRow from '../components/SensorRow';
import axios from 'axios';


function Sensor() {
    const [sensor, setSensor] = useState([]);

    useEffect(() => {
    axios.get("https://h2-api-z7sq.onrender.com/api/sensor/latest?deviceId=sensorcuakhai")

      .then(res => {
        console.log("Data:", res.data);
        const sen = new SensorModel({
            id : res.data.id,
            deviceid : res.data.deviceId,
            timestamp : res.data.timestamp,
            ppm : res.data.hydrogenPpm,
            alert : res.data.alertLevel
        });
        setSensor([sen]); 
      })
      .catch(err => {
        console.error("Cannot connect to server:", err);
      });
  }, [sensor]);

    const list = sensor.map((sensor) => {
        return (
            <SensorRow key={sensor.id} sensor={sensor} />
        )
    })

    return (
        <div id="overview" class="page active">
            <div class="page-header">
                <h1 class="page-title">Sensor Data</h1>
                <p class="page-subtitle">Detailed information of sensors today</p>
            </div>

            <div class="chart-container">
                <h3 style={{"margin-bottom": "20px"}}>Today's Collected Data</h3>
                <table class="sensor-table">
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Sensor ID</th>
                                <th>H2 (ppm)</th>
                                <th>Status</th>
                            </tr>

                        </thead>
                    <tbody id="sensorTableBody">
                        {list}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Sensor;