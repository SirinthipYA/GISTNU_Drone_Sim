Blockly.defineBlocksWithJsonArray([
  {
    "type": "drone_takeoff",
    "message0": "TakeOff",
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#214454",
    "tooltip": "เริ่มการบินของโดรน"
  },
  {
    "type": "drone_move_up",
    "message0": "Fly Up %1 cm",
    "args0": [{ "type": "input_value", "name": "DISTANCE", "check": "Number" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#289c8f",
    "tooltip": "ให้โดรนบินขึ้นในแนวตั้ง"
  },
  {
    "type": "drone_move_down",
    "message0": "Fly Down %1 cm",
    "args0": [{ "type": "input_value", "name": "DISTANCE", "check": "Number" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#289c8f",
    "tooltip": "ให้โดรนบินลงในแนวตั้ง"
  },
  {
    "type": "drone_land",
    "message0": "Land",
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#ea6e55",
    "tooltip": "ให้โดรนลงจอด"
  },
  {
    "type": "drone_move_forward",
    "message0": "Fly Backward %1 cm",
    "args0": [{ "type": "input_value", "name": "DISTANCE", "check": "Number" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#289c8f",
    "tooltip": "เคลื่อนโดรนไปข้างหน้า"
  },
  {
    "type": "drone_move_backward",
    "message0": "Fly Forward %1 cm",
    "args0": [{ "type": "input_value", "name": "DISTANCE", "check": "Number" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#289c8f",
    "tooltip": "ถอยหลัง"
  },
  {
    "type": "drone_rotate_left",
    "message0": "Yew Right %1 °",
    "args0": [{ "type": "input_value", "name": "DEGREE", "check": "Number" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#289c8f",
    "tooltip": "หมุนโดรนไปทางซ้าย"
  },
  {
    "type": "drone_rotate_right",
    "message0": "Yew Left %1 °",
    "args0": [{ "type": "input_value", "name": "DEGREE", "check": "Number" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#289c8f",
    "tooltip": "หมุนโดรนไปทางขวา"
  },
  {
    "type": "drone_move_forward_left",
    "message0": "Fly Right %1 cm",
    "args0": [{ "type": "input_value", "name": "DISTANCE", "check": "Number" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#289c8f",
    "tooltip": "เคลื่อนโดรนไปข้างหน้าทางซ้าย"
  },
  {
    "type": "drone_move_forward_right",
    "message0": "Fly Left %1 cm",
    "args0": [{ "type": "input_value", "name": "DISTANCE", "check": "Number" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#289c8f",
    "tooltip": "เคลื่อนโดรนไปข้างหน้าทางขวา"
  },
  {
    "type": "controls_repeat_ext",
    "message0": "repeat %1 times",
    "args0": [
      {
        "type": "input_value",
        "name": "TIMES",
        "check": "Number"
      }
    ],
    "message1": "do %1",
    "args1": [
      {
        "type": "input_statement",
        "name": "DO"
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": "#e8c26b",
    "tooltip": "วนซ้ำคำสั่งจำนวนครั้งที่กำหนด เพื่อให้โดรนบินแบบวนลูป"
  }
]);

const workspace = Blockly.inject('blocklyDiv', {
  toolbox: `
    <xml>
      <block type="drone_takeoff"></block>
      <block type="drone_move_up"><value name="DISTANCE"><shadow type="math_number"><field name="NUM">50</field></shadow></value></block>
      <block type="drone_move_down"><value name="DISTANCE"><shadow type="math_number"><field name="NUM">50</field></shadow></value></block>
      <block type="drone_move_backward"><value name="DISTANCE"><shadow type="math_number"><field name="NUM">50</field></shadow></value></block>
      <block type="drone_move_forward"><value name="DISTANCE"><shadow type="math_number"><field name="NUM">50</field></shadow></value></block>
      <block type="drone_move_forward_right"><value name="DISTANCE"><shadow type="math_number"><field name="NUM">50</field></shadow></value></block>
      <block type="drone_move_forward_left"><value name="DISTANCE"><shadow type="math_number"><field name="NUM">50</field></shadow></value></block>
      <block type="drone_rotate_right"><value name="DEGREE"><shadow type="math_number"><field name="NUM">90</field></shadow></value></block>
      <block type="drone_rotate_left"><value name="DEGREE"><shadow type="math_number"><field name="NUM">90</field></shadow></value></block>
      
      <block type="controls_repeat_ext">
        <value name="TIMES">
          <shadow type="math_number">
            <field name="NUM">3</field>
          </shadow>
        </value>
      </block>
           <block type="drone_land"></block>
    </xml>
  `,
  trashcan: true
});