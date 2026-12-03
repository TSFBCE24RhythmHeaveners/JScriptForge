Blockly.defineBlocksWithJsonArray([
{
  "type": "wick_xpos_set",
  "message0": "set x-position to %1",
  "args0": [
    {
      "type": "input_value",
      "name": "xpos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's X-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_ypos_set",
  "message0": "set y-position to %1",
  "args0": [
    {
      "type": "input_value",
      "name": "ypos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's Y-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xpos_change",
  "message0": "change x-position by %1",
  "args0": [
    {
      "type": "input_value",
      "name": "xpos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's X-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_ypos_change",
  "message0": "change y-position by %1",
  "args0": [
    {
      "type": "input_value",
      "name": "ypos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's Y-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xpos",
  "message0": "current x-position %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's X-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_ypos",
  "message0": "current y-position %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's Y-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_sprite_width",
  "message0": "current width %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's width.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_sprite_height",
  "message0": "current height %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's height.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xscale_set",
  "message0": "set x-stretch to %1",
  "args0": [
    {
      "type": "input_value",
      "name": "xscale",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's X-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_yscale_set",
  "message0": "set y-stretch to %1",
  "args0": [
    {
      "type": "input_value",
      "name": "yscale",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's Y-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xscale_change",
  "message0": "change x-stretch by %1",
  "args0": [
    {
      "type": "input_value",
      "name": "xscale",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's X-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_yscale_change",
  "message0": "change y-stretch by %1",
  "args0": [
    {
      "type": "input_value",
      "name": "yscale",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's Y-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xscale",
  "message0": "current x-stretch %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's X-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_yscale",
  "message0": "current y-stretch %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's Y-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_angle_set",
  "message0": "set angle to %1 °",
  "args0": [
    {
      "type": "input_value",
      "name": "angle",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's angle.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_angle_right",
  "message0": "rotate forward by %1 °",
  "args0": [
    {
      "type": "input_value",
      "name": "angle",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's angle clockwise.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_angle_left",
  "message0": "rotate backward by %1 °",
  "args0": [
    {
      "type": "input_value",
      "name": "angle",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's angle counter-clockwise.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_angle",
  "message0": "current angle %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's X-stretch.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_opacity_set",
  "message0": "set opacity to %1",
  "args0": [
    {
      "type": "input_value",
      "name": "opacity",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's opacity.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_opacity_change",
  "message0": "change opacity by %1",
  "args0": [
    {
      "type": "input_value",
      "name": "opacity",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's opacity.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_opacity_show",
  "message0": "show %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Shows the current sprite without deleting itself.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_opacity_hide",
  "message0": "hide %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Hides the current sprite without deleting itself.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_opacity",
  "message0": "current opacity %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's opacity.",
  "helpUrl": "",
  "inputsInline": true
}
]);
Blockly.JavaScript['wick_xpos_set'] = function(block) {
  var sprite_xpos_set = Blockly.JavaScript.valueToCode(block, 'xpos', javascript.Order.ATOMIC);
  var code = 'this.x = (' + sprite_xpos_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_ypos_set'] = function(block) {
  var sprite_ypos_set = Blockly.JavaScript.valueToCode(block, 'ypos', javascript.Order.ATOMIC);
  var code = 'this.y = (' + sprite_ypos_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_xpos_change'] = function(block) {
  var sprite_xpos_change = Blockly.JavaScript.valueToCode(block, 'xpos', javascript.Order.ATOMIC);
  var code = 'this.x += (' + sprite_xpos_change + ');\n';
  return code;
};
Blockly.JavaScript['wick_ypos_change'] = function(block) {
  var sprite_ypos_change = Blockly.JavaScript.valueToCode(block, 'ypos', javascript.Order.ATOMIC);
  var code = 'this.y += (' + sprite_ypos_change + ');\n';
  return code;
};
Blockly.JavaScript['wick_xpos'] = function(block) {
  var code = 'this.x';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_ypos'] = function(block) {
  var code = 'this.y';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_sprite_width'] = function(block) {
  var code = 'this.width';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_sprite_height'] = function(block) {
  var code = 'this.height';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_xscale_set'] = function(block) {
  var sprite_xscale_set = Blockly.JavaScript.valueToCode(block, 'xscale', javascript.Order.ATOMIC);
  var code = 'this.scaleX = (' + sprite_xscale_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_yscale_set'] = function(block) {
  var sprite_yscale_set = Blockly.JavaScript.valueToCode(block, 'yscale', javascript.Order.ATOMIC);
  var code = 'this.scaleY = (' + sprite_yscale_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_xscale_change'] = function(block) {
  var sprite_xscale_change = Blockly.JavaScript.valueToCode(block, 'xscale', javascript.Order.ATOMIC);
  var code = 'this.scaleX += (' + sprite_xscale_change + ');\n';
  return code;
};
Blockly.JavaScript['wick_yscale_change'] = function(block) {
  var sprite_yscale_change = Blockly.JavaScript.valueToCode(block, 'yscale', javascript.Order.ATOMIC);
  var code = 'this.scaleY += (' + sprite_yscale_change + ');\n';
  return code;
};
Blockly.JavaScript['wick_xscale'] = function(block) {
  var code = 'this.scaleX';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_yscale'] = function(block) {
  var code = 'this.scaleY';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_angle_set'] = function(block) {
  var sprite_angle_set = Blockly.JavaScript.valueToCode(block, 'angle', javascript.Order.ATOMIC);
  var code = 'this.rotation = (' + sprite_angle_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_angle_right'] = function(block) {
  var sprite_angle_right = Blockly.JavaScript.valueToCode(block, 'angle', javascript.Order.ATOMIC);
  var code = 'this.rotation += (' + sprite_angle_right + ');\n';
  return code;
};
Blockly.JavaScript['wick_angle_left'] = function(block) {
  var sprite_angle_left = Blockly.JavaScript.valueToCode(block, 'angle', javascript.Order.ATOMIC);
  var code = 'this.rotation -= (' + sprite_angle_left + ');\n';
  return code;
};
Blockly.JavaScript['wick_angle'] = function(block) {
  var code = 'this.rotation';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_opacity_set'] = function(block) {
  var sprite_opacity_set = Blockly.JavaScript.valueToCode(block, 'opacity', javascript.Order.ATOMIC);
  var code = 'this.opacity = (' + sprite_opacity_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_opacity_change'] = function(block) {
  var sprite_opacity_change = Blockly.JavaScript.valueToCode(block, 'opacity', javascript.Order.ATOMIC);
  var code = 'this.opacity += (' + sprite_opacity_change + ' / 100);\n';
  return code;
};
Blockly.JavaScript['wick_opacity_show'] = function(block) {
  var code = 'this.opacity = 1;\n';
  return code;
};
Blockly.JavaScript['wick_opacity_hide'] = function(block) {
  var code = 'this.opacity = 0;\n';
  return code;
};
Blockly.JavaScript['wick_opacity'] = function(block) {
  var code = 'this.opacity';
  return [code, Blockly.JavaScript.ORDER_NONE];
};