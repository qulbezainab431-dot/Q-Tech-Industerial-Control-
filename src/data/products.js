const product = (id, name, image, description, details = {}) => ({
  id,
  name,
  image,
  description,
  features: details.features || [],
  applications: details.applications || [],
  specifications: details.specifications || [],
  source: details.source || "",
});

const products = {
  "Control Devices": [
    product(101, "Digital Temperature Controller", "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85", "A controller for monitoring and regulating industrial temperature processes."),
    product(102, "PID Process Controller", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85", "Programmable PID control for stable regulation of process variables."),
    product(103, "Programmable Logic Controller", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85", "Flexible automation control for machinery, sensors and industrial equipment."),
  ],
  "Signal Converters": [
    product(201, "Signal Isolator", "/assets/industrial/signal-converter.svg", "Provides electrical isolation and signal conditioning between compatible industrial devices.", {
      applications: ["Control panels", "Sensor interfaces", "PLC systems"],
      specifications: ["Input, output, isolation rating and supply: select by model; confirm before ordering."],
    }),
    product(202, "Temperature Transmitter", "/assets/industrial/temperature-transmitter.svg", "Converts a compatible temperature sensor signal into a standardized output for a control or monitoring system.", {
      applications: ["Process monitoring", "Control panels", "Industrial automation"],
      specifications: [
        "Category choice is pending Q-Tech confirmation: Signal Converter or Temperature Transmitter.",
        "Sensor input, output protocol, accuracy and range are model-dependent; confirm against the selected datasheet.",
      ],
    }),
  ],
  "Pressure Transmitters": [
    product(301, "WIKA A-10 Pressure Sensor", "/assets/industrial/pressure-transmitter.svg", "WIKA describes its A-10 as a pressure sensor for industrial environments. Available measuring ranges and configuration depend on the selected variant; consult the official product page and datasheet.", {
      features: ["Pressure sensor for industrial applications", "Gauge, vacuum and absolute pressure versions are described by WIKA", "Variant-specific measuring ranges and connections"],
      applications: ["Industrial machinery", "Process measurement", "Pressure monitoring"],
      specifications: ["Exact range, output, accuracy, process connection and wetted materials: confirm using the selected WIKA A-10 variant and datasheet."],
      source: "https://www.wika.com/en-gb/a_10.WIKA",
    }),
    product(302, "Industrial Pressure Transmitter", "/assets/industrial/pressure-transmitter.svg", "A pressure transmitter converts pressure at its sensing element into an electrical output for an instrument, controller or monitoring system. Configure to the application and verify all model-specific ratings.", {
      applications: ["Pipelines and vessels", "Hydraulic systems", "Process control"],
      specifications: ["Pressure range, output, accuracy, connection and media compatibility: to be confirmed for the selected model."],
    }),
  ],
  "Portable Flow Meters": [
    product(401, "Portable Flow Meter", "/assets/industrial/portable-flow-meter.svg", "A portable flow-measurement instrument for field checks and temporary monitoring. Measurement technology and compatibility depend on the selected meter and the pipe/process.", {
      applications: ["Field diagnostics", "Process surveys", "Temporary flow checks"],
      specifications: ["Measurement principle, pipe range, fluid compatibility, accuracy and included accessories: confirm by model."],
    }),
  ],
  "Thermocouples & PT100": [
    product(501, "Thermocouple Assemblies", "/assets/industrial/thermocouple.svg", "A thermocouple uses the voltage generated at the junction of dissimilar conductors to indicate temperature. Common standardized letter designations include Types B, E, J, K, N, R, S and T; suitability depends on the materials and application.", {
      features: ["Junction and thermoelement wires", "Insulation and protective sheath selected for the environment", "Available in grounded, ungrounded or exposed-junction constructions when specified"],
      applications: ["Furnaces and kilns", "Process equipment", "Temperature testing"],
      specifications: ["Thermocouple type, sheath material, diameter, insertion length, junction, termination and calibrated range: confirm for each build."],
      source: "https://its90.nist.gov/",
    }),
    product(502, "Mineral-Insulated Thermocouple", "/assets/industrial/mineral-insulated-thermocouple.svg", "A mineral-insulated construction places thermoelement conductors inside compacted mineral insulation and a metal sheath. The sheath alloy, diameter and sensor type must be selected for the process.", {
      features: ["Metal-sheathed construction", "Compact mineral insulation around the conductors", "Bendability and performance depend on sheath size and construction"],
      applications: ["Industrial furnaces", "Process lines", "Locations needing a sheathed probe"],
      specifications: ["Type, sheath alloy, diameter, length, junction and temperature limits: manufacturer configuration required."],
    }),
    product(503, "High-Temperature Thermocouple", "/assets/industrial/thermocouple.svg", "Thermocouples for elevated-temperature service require a suitable thermoelement type, protection tube and installation design. No single temperature limit applies to every construction.", {
      applications: ["Furnaces", "Heat-treatment equipment", "High-temperature process monitoring"],
      specifications: ["Type, protection tube, atmosphere, maximum operating temperature and service life: verify with the manufacturer for the application."],
    }),
    product(504, "PT100 Temperature Sensor", "/assets/industrial/pt100.svg", "A Pt100 is a platinum resistance temperature detector with a nominal resistance of 100 ohms at 0 °C. Temperature is inferred from the change in platinum resistance; the sensor assembly and wiring determine the installed performance.", {
      features: ["Platinum resistance element", "2-, 3- and 4-wire connection options", "Probe assembly can be selected for the process"],
      applications: ["Process temperature measurement", "Plant equipment", "Laboratory and utility systems"],
      specifications: ["Element class, temperature range, probe construction, sheath, insertion length and connection: confirm from the selected datasheet."],
      source: "https://www.wika.com/en-gb/tr10_b.WIKA",
    }),
  ],
  "Digital Temperature Sensors": [
    product(601, "Maxwell Temperature Sensors", "/assets/industrial/pt100.svg", "Brand listing requested for Maxwell. Confirm the official brand spelling, product range, image rights and available models before publication."),
    product(602, "Odel Temperature Sensors", "/assets/industrial/pt100.svg", "Brand name shown as supplied in the brief. Official spelling, product range, image rights and available models require confirmation."),
  ],
  "TM Transmitters": [
    product(701, "Honeywell Temperature Transmitters", "/assets/industrial/temperature-transmitter.svg", "Honeywell brand requested for the temperature transmitter range. Product models and any supply or distribution relationship must be confirmed.", {
      source: "https://process.honeywell.com/us/en/products/measurement-instrumentation",
    }),
    product(702, "Rosemount Temperature Transmitters", "/assets/industrial/temperature-transmitter.svg", "Rosemount brand requested for the temperature transmitter range. Confirm the required model and local availability with the manufacturer.", {
      source: "https://www.emerson.com/en-us/automation/measurement-instrumentation/temperature-measurement",
    }),
    product(703, "Endress+Hauser Temperature Transmitters", "/assets/industrial/temperature-transmitter.svg", "Endress+Hauser brand requested for the temperature transmitter range. Confirm the required model and local availability with the manufacturer.", {
      source: "https://www.endress.com/en/field-instruments-overview/temperature-measurement-thermometers-transmitters",
    }),
  ],
  "TC and RT Cables": [
    product(801, "Thermocouple Extension Cable", "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85", "Cable selected to match a thermocouple type and its installation environment."),
    product(802, "RTD Extension Cable", "https://images.unsplash.com/photo-1545987796-200677ee1011?auto=format&fit=crop&w=900&q=85", "Cable for connecting resistance temperature sensors to compatible instrumentation."),
  ],
  "Utility Software": [
    product(901, "Industrial Monitoring Software", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85", "Monitoring software for connected industrial instruments."),
    product(902, "Device Configuration Software", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85", "Configuration software for supported devices."),
  ],
  "SEMM Instruments": [
    product(1001, "Precision Measurement Instrument", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85", "Measurement instrument for industrial and laboratory use."),
  ],
};

export const categoryAliases = {
  "Data Loggers": "Pressure Transmitters",
  "Digital Thermometers": "Pressure Transmitters",
  "Humidity & Temperature Devices": "Portable Flow Meters",
  "Industrial Instruments": "Thermocouples & PT100",
  "Digital Temperature Sensor": "Digital Temperature Sensors",
  "Sensors": "Digital Temperature Sensors",
};

export default products;
