import React from 'react'

const CityWeather = ({city, temperature, condition, humidity}) => {
    const cardStyle = {
        backgroundColor: temperature > 30 ? "#ffdddd" : "#d9ecff",
        border: "1px solid #ccc",
        borderRadius: "10px",
        width: "220px",
        padding: "1rem",
        textAlign: "center",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        transition: "0.3s",
    };

    return (
        <div style={cardStyle}>
            <h3>{city}</h3>
            <p>
                <strong>Temperature:</strong> {temperature}°C
            </p>
            <p>
                <strong>Condition:</strong> {condition}
            </p>
            <p>
                <strong>Humidity:</strong> {humidity}%
            </p>
        </div>
    );
}
export default CityWeather