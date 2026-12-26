Blockly.defineBlocksWithJsonArray([
{
  "type": "wick_mouse_position",
  "tooltip": "The position of the mouse cursor.",
  "helpUrl": "",
  "message0": "mouse %1 position",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "position_type",
      "options": [
        [
          "X",
          "mouseX"
        ],
		[
          "Y",
          "mouseY"
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 54
},
{
  "type": "wick_mouse_move",
  "tooltip": "How much the mouse moves.",
  "helpUrl": "",
  "message0": "mouse move %1",
  "args0": [
    {
      "type": "field_dropdown",
      "name": "position_type",
      "options": [
        [
          "X",
          "mouseMoveX"
        ],
		[
          "Y",
          "mouseMoveY"
        ]
      ]
    }
  ],
  "output": "Number",
  "colour": 54
},
{
  "type": "wick_last_key_pressed",
  "tooltip": "The last key you pressed",
  "helpUrl": "",
  "message0": "last key pressed",
  "output": null,
  "colour": 54
},
{
  "type": "wick_indicate_key_pressed",
  "tooltip": "To indicate a press of a specific key.",
  "helpUrl": "",
  "message0": "key %1 pressed?",
    "args0": [
    {
      "type": "field_dropdown",
      "name": "key_pressed",
      "options": [
        [
          "spacebar",
          "space"
        ],
	    [
          "return",
          "enter"
        ],
        [
          "right arrow",
          "right"
        ],
        [
          "left arrow",
          "left"
        ],
        [
          "down arrow",
          "down"
        ],
        [
          "up arrow",
          "up"
        ],
        [
          "1",
          "1"
        ],
        [
          "2",
          "2"
        ],
        [
          "3",
          "3"
        ],
        [
          "4",
          "4"
        ],
        [
          "5",
          "5"
        ],
        [
          "6",
          "6"
        ],
        [
          "7",
          "7"
        ],
        [
          "8",
          "8"
        ],
        [
          "9",
          "9"
        ],
        [
          "a",
          "a"
        ],
        [
          "b",
          "b"
        ],
        [
          "c",
          "c"
        ],
        [
          "d",
          "d"
        ],
        [
          "e",
          "e"
        ],
        [
          "f",
          "f"
        ],
        [
          "g",
          "g"
        ],
        [
          "h",
          "h"
        ],
        [
          "i",
          "i"
        ],
        [
          "j",
          "j"
        ],
        [
          "k",
          "k"
        ],
        [
          "l",
          "l"
        ],
        [
          "m",
          "m"
        ],
        [
          "n",
          "n"
        ],
        [
          "o",
          "o"
        ],
        [
          "p",
          "p"
        ],
        [
          "q",
          "q"
        ],
        [
          "r",
          "r"
        ],
        [
          "s",
          "s"
        ],
        [
          "t",
          "t"
        ],
        [
          "u",
          "u"
        ],
        [
          "v",
          "v"
        ],
        [
          "w",
          "w"
        ],
        [
          "x",
          "x"
        ],
        [
          "y",
          "y"
        ],
        [
          "z",
          "z"
        ]
      ]
    }
  ],
  "output": "Boolean",
  "colour": 54
}
]);
Blockly.JavaScript['wick_mouse_position'] = function(block) {
  var dropdown_positiontype = block.getFieldValue('position_type');
  var code = '' + dropdown_positiontype + '';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_mouse_move'] = function(block) {
  var dropdown_positiontype = block.getFieldValue('position_type');
  var code = '' + dropdown_positiontype + '';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_last_key_pressed'] = function(block) {
  var code = 'key';
  return [code, Blockly.JavaScript.ORDER_NONE];
};
Blockly.JavaScript['wick_indicate_key_pressed'] = function(block) {
  var dropdown_key = block.getFieldValue('key_pressed');
  var code = 'key = ' + dropdown_key + '';
  return [code, Blockly.JavaScript.ORDER_NONE];
};