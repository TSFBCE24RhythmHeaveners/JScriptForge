Blockly.defineBlocksWithJsonArray([
{
  "type": "wick_xpos_set",
  "message0": "set %1 x-position to %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "xpos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's or the parent of said sprite's X-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_ypos_set",
  "message0": "set %1 y-position to %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "ypos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's or the parent of said sprite's Y-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xpos_change",
  "message0": "change %1 x-position by %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "xpos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's or the parent of said sprite's X-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_ypos_change",
  "message0": "change %1 y-position by %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "ypos",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's or the parent of said sprite's Y-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xpos",
  "message0": "%1 's current x-position",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's or the parent of said sprite's X-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_ypos",
  "message0": "%1 's current y-position",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's or the parent of said sprite's Y-position.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_sprite_width",
  "message0": "%1 's current width",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's or the parent of said sprite's width.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_sprite_height",
  "message0": "%1 's current height",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's or the parent of said sprite's height.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xscale_set",
  "message0": "set %1 x-stretch to %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "xscale",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's or the parent of said sprite's X-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_yscale_set",
  "message0": "set %1 y-stretch to %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "yscale",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's or the parent of said sprite's Y-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xscale_change",
  "message0": "change %1 x-stretch by %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "xscale",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's or the parent of said sprite's X-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_yscale_change",
  "message0": "change %1 y-stretch by %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "yscale",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's or the parent of said sprite's Y-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_xscale",
  "message0": "%1 's current x-stretch",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's or the parent of said sprite's X-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_yscale",
  "message0": "%1 's current y-stretch",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's or the parent of said sprite's Y-stretch.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_angle_set",
  "message0": "set %1 angle to %2 °",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
	{
      "type": "input_value",
      "name": "angle",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's or the parent of said sprite's angle.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_angle_right",
  "message0": "rotate %1 forward by %2 °",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "angle",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's or the parent of said sprite's angle clockwise.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_angle_left",
  "message0": "rotate %1 backward by %2 °",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "angle",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's or the parent of said sprite's angle counter-clockwise.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_angle",
  "message0": "%1 's current angle",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's or the parent of said sprite's angle.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_opacity_set",
  "message0": "set %1 opacity to %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "opacity",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Sets the current sprite's or the parent of said sprite's opacity.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_opacity_change",
  "message0": "change %1 opacity by %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "opacity",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Increases the current sprite's or the parent of said sprite's opacity.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_opacity_show",
  "message0": "show %1",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Shows the current sprite or the parent of said sprite without deleting itself.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_opacity_hide",
  "message0": "hide %1",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Hides the current sprite or the parent of said sprite without deleting itself.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_opacity",
  "message0": "%1 's current opacity",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite's or the parent of said sprite's opacity.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_frame_name",
  "message0": "%1 's current frame name",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": null,
  "colour": 165,
  "tooltip": "The current sprite or the parent of said sprite frame's name.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_frame_number",
  "message0": "%1 's current frame number",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "The current sprite or the parent of said sprite frame's number.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_make_clone",
  "message0": "create clone of %1",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Creates a clone of the current sprite or the parent of said sprite.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_count_clones",
  "message0": "how much clones %1 has",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 165,
  "tooltip": "Counts the clones of the current sprite or the parent of said sprite.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_text_change",
  "message0": "change text object %1 's text to %2 ",
  "args0": [
    {
      "type": "input_value",
      "name": "text_object_name",
      "check": null
    },
    {
      "type": "input_value",
      "name": "text_target_change",
      "check": null
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 165,
  "tooltip": "Changes what a text object says.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_hits",
  "message0": "%1 is touching %2",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "target",
      "options": [
        [
          "sprite",
          "this."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "hitting",
      "check": null
    }
  ],
  "output": "Boolean",
  "colour": 165,
  "tooltip": "Determine if two objects hit each other,",
  "helpUrl": "",
  "inputsInline": false
}
]);
Blockly.JavaScript['wick_xpos_set'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_xpos_set = Blockly.JavaScript.valueToCode(block, 'xpos', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'x = (' + sprite_xpos_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_ypos_set'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_ypos_set = Blockly.JavaScript.valueToCode(block, 'ypos', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'y = (' + sprite_ypos_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_xpos_change'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_xpos_change = Blockly.JavaScript.valueToCode(block, 'xpos', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'x += (' + sprite_xpos_change + ');\n';
  return code;
};
Blockly.JavaScript['wick_ypos_change'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_ypos_change = Blockly.JavaScript.valueToCode(block, 'ypos', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'y += (' + sprite_ypos_change + ');\n';
  return code;
};
Blockly.JavaScript['wick_xpos'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'x';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_ypos'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'y';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_sprite_width'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'width';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_sprite_height'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'height';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_xscale_set'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_xscale_set = Blockly.JavaScript.valueToCode(block, 'xscale', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'scaleX = (' + sprite_xscale_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_yscale_set'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_yscale_set = Blockly.JavaScript.valueToCode(block, 'yscale', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'scaleY = (' + sprite_yscale_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_xscale_change'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_xscale_change = Blockly.JavaScript.valueToCode(block, 'xscale', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'scaleX += (' + sprite_xscale_change + ');\n';
  return code;
};
Blockly.JavaScript['wick_yscale_change'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_yscale_change = Blockly.JavaScript.valueToCode(block, 'yscale', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'scaleY += (' + sprite_yscale_change + ');\n';
  return code;
};
Blockly.JavaScript['wick_xscale'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'scaleX';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_yscale'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'scaleY';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_angle_set'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_angle_set = Blockly.JavaScript.valueToCode(block, 'angle', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'rotation = (' + sprite_angle_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_angle_right'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_angle_right = Blockly.JavaScript.valueToCode(block, 'angle', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'rotation += (' + sprite_angle_right + ');\n';
  return code;
};
Blockly.JavaScript['wick_angle_left'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_angle_left = Blockly.JavaScript.valueToCode(block, 'angle', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'rotation -= (' + sprite_angle_left + ');\n';
  return code;
};
Blockly.JavaScript['wick_angle'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'rotation';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_opacity_set'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_opacity_set = Blockly.JavaScript.valueToCode(block, 'opacity', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'opacity = (' + sprite_opacity_set + ');\n';
  return code;
};
Blockly.JavaScript['wick_opacity_change'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var sprite_opacity_change = Blockly.JavaScript.valueToCode(block, 'opacity', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'opacity += (' + sprite_opacity_change + ' / 100);\n';
  return code;
};
Blockly.JavaScript['wick_opacity_show'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'opacity = 1;\n';
  return code;
};
Blockly.JavaScript['wick_opacity_hide'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'opacity = 0;\n';
  return code;
};
Blockly.JavaScript['wick_opacity'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'opacity';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_frame_name'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'currentFrameName';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_frame_number'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'currentFrameNumber';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_make_clone'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'clone();\n';
  return code;
};
Blockly.JavaScript['wick_count_clones'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'clones';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_text_change'] = function(block) {
  var value_text_object_name = Blockly.JavaScript.valueToCode(block, 'text_object_name', javascript.Order.ATOMIC);
  var value_text_target_change = Blockly.JavaScript.valueToCode(block, 'text_target_change', javascript.Order.ATOMIC);
  var code = '' + value_text_object_name + '' + '.setText(' + value_text_target_change + ')';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_hits'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var value_hitting = Blockly.JavaScript.valueToCode(block, 'hitting', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'hits(' + value_hitting + ')';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
