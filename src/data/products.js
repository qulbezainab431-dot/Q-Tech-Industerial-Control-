const commonFeatures = [
  "Industrial-grade construction",
  "Reliable long-term operation",
  "Easy system integration",
  "Technical support available",
];

const makeProduct = (id, name, image, description, features = commonFeatures, applications) => ({
  id,
  name,
  image,
  description,
  features,
  applications,
});

const products = {
  "Control Devices": [
    makeProduct(101, "Digital Temperature Controller", "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85", "A precise controller for monitoring and regulating industrial temperature processes.", undefined, ["Manufacturing", "Furnaces", "Process control"]),
    makeProduct(102, "PID Process Controller", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85", "Programmable PID control for stable regulation of pressure, temperature and process variables."),
    makeProduct(103, "Programmable Logic Controller", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", "Flexible automation control for machinery, sensors and industrial equipment."),
    makeProduct(104, "Motor and Load Controller", "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=85", "Reliable control equipment for industrial motors and connected loads."),
  ],
  "Signal Converters": [
    makeProduct(201, "Signal Isolator", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85", "Provides electrical isolation and clean signal transmission between industrial devices.", undefined, ["Control panels", "Sensors", "PLC systems"]),
    makeProduct(202, "Universal Signal Transmitter", "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85", "Converts and transmits standard process signals across industrial measurement systems."),
    makeProduct(203, "Loop Powered Converter", "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85", "Compact signal conversion powered directly from the instrument loop."),
    makeProduct(204, "Frequency Signal Converter", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", "Accurate frequency signal conditioning for measurement and automation networks."),
  ],
  "Data Loggers": [
    makeProduct(301, "Temperature Data Logger", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85", "Records temperature readings with stable timing for analysis and reporting.", undefined, ["Cold storage", "Laboratories", "Production"]),
    makeProduct(302, "Humidity Data Logger", "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=85", "Monitors environmental humidity and temperature over time."),
    makeProduct(303, "Multi-Channel Data Logger", "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85", "Collects measurements from multiple sensors through a single logging system."),
    makeProduct(304, "Digital Process Recorder", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", "Visual display and recording for key production process parameters."),
  ],
  "Humidity & Temperature Devices": [
    makeProduct(401, "Digital Thermometer", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85", "A clear, responsive digital thermometer for industrial temperature measurement.", undefined, ["Industrial process", "HVAC", "Laboratories"]),
    makeProduct(402, "Infrared Thermometer", "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85", "Non-contact temperature measurement for machinery and difficult-to-reach surfaces."),
    makeProduct(403, "Industrial Temperature Sensor", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", "Durable sensing element for continuous temperature monitoring."),
    makeProduct(404, "Digital Temperature Controller", "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85", "Displays and controls temperature within a configured set point range."),
    makeProduct(405, "Temperature Data Logger", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85", "Portable logging solution for temperature monitoring and validation."),
    makeProduct(406, "Digital Humidity Meter", "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=85", "Measures relative humidity and ambient temperature for environmental control."),
  ],
  "Sensors": [
    makeProduct(501, "Industrial Temperature Sensor", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", "Accurate sensor for demanding industrial temperature applications.", undefined, ["Machinery", "HVAC", "Production"]),
    makeProduct(502, "Proximity Sensor", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85", "Detects nearby objects to support position sensing and automation."),
    makeProduct(503, "Industrial Pressure Sensor", "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85", "Monitors fluid or gas pressure in industrial process systems."),
    makeProduct(504, "Humidity Sensor", "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=85", "Provides dependable relative humidity measurement for control applications."),
  ],
  "TC and RT Cables": [
    makeProduct(601, "Thermocouple Extension Cable", "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85", "Temperature measurement cable designed for thermocouple extension runs.", undefined, ["Furnaces", "Kilns", "Process systems"]),
    makeProduct(602, "RTD Extension Cable", "https://images.unsplash.com/photo-1545987796-200677ee1011?auto=format&fit=crop&w=900&q=85", "Low-noise cable for connecting RTD temperature sensors."),
    makeProduct(603, "Compensating Cable", "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=85", "Cable assembly intended to preserve thermocouple signal accuracy."),
    makeProduct(604, "Shielded Instrument Cable", "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85", "Shielded wiring for stable measurement signal transmission."),
  ],
  "Utility Software": [
    makeProduct(701, "Industrial Monitoring Software", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85", "Visual monitoring software for connected industrial instruments.", undefined, ["Operations", "Quality", "Reporting"]),
    makeProduct(702, "Device Configuration Software", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85", "Configure parameters and communication settings for supported devices."),
    makeProduct(703, "Process Data Management", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85", "Organize and review logged measurements for operational decisions."),
    makeProduct(704, "Control and Diagnostics Software", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", "Supports setup, diagnostics and monitoring of automation systems."),
  ],
  "SEMM Instruments": [
    makeProduct(801, "Precision Measurement Instrument", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85", "Professional measurement instrument for industrial and laboratory use.", undefined, ["Calibration", "Inspection", "Quality control"]),
    makeProduct(802, "Digital Monitoring Instrument", "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85", "Digital display instrument for continuous measurement monitoring."),
    makeProduct(803, "Industrial Testing Instrument", "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85", "Supports field testing and verification of industrial equipment."),
    makeProduct(804, "Portable Calibration Instrument", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85", "Portable device for on-site calibration and performance checks."),
  ],
};

export default products;