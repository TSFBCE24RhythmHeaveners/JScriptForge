Blockly.defineBlocksWithJsonArray([
{
  "type": "wick_play",
  "message0": "play %1 timeline",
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
          "project",
          "project."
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
  "colour": 0,
  "tooltip": "Starts the current sprite's, a project's, or the parent of said sprite's timeline.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_stop",
  "message0": "stop project timeline %1",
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
          "project",
          "project."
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
  "colour": 0,
  "tooltip": "Stops the current sprite's, a project's, or the parent of said sprite's timeline.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_go_play",
  "message0": "go to %1 frame %2 and play",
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
          "project",
          "project."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "frame",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Steps to the current sprite's, a project's, or the parent of said sprite's specific frame, then starts its timeline.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_go_stop",
  "message0": "go to %1 frame %2 and stop",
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
          "project",
          "project."
        ],
        [
          "parent",
          "parent."
        ]
      ]
    },
    {
      "type": "input_value",
      "name": "frame",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Steps to the current sprite's, a project's, or the parent of said sprite's specific frame, then stops its timeline.",
  "helpUrl": "",
  "inputsInline": true
},
{
  "type": "wick_nextframe",
  "message0": "go to next project frame %1",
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
          "project",
          "project."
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
  "colour": 0,
  "tooltip": "Moves the playhead to the current sprite's, a project's, or the parent of said sprite's next frame.",
  "helpUrl": "",
  "inputsInline": false
},
{
  "type": "wick_prevframe",
  "message0": "go to previous project frame %1",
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
          "project",
          "project."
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
  "colour": 0,
  "tooltip": "Moves the playhead to the the current sprite's, a project's, or the parent of said sprite's previous frame.",
  "helpUrl": "",
  "inputsInline": false
}
]);
Blockly.JavaScript['wick_play'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'play();\n';
  return code;
};
Blockly.JavaScript['wick_stop'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'stop();\n';
  return code;
};
Blockly.JavaScript['wick_go_play'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var go_play_frame = Blockly.JavaScript.valueToCode(block, 'frame', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'gotoAndPlay(' + go_play_frame + ');\n';
  return code;
};
Blockly.JavaScript['wick_go_stop'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var go_stop_frame = Blockly.JavaScript.valueToCode(block, 'frame', javascript.Order.ATOMIC);
  var code = '' + dropdown_target + '' + 'gotoAndStop(' + go_stop_frame + ');\n';
  return code;
};
Blockly.JavaScript['wick_nextframe'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'gotoPrevFrame();\n';
  return code;
};
Blockly.JavaScript['wick_prevframe'] = function(block) {
  var dropdown_target = block.getFieldValue('target');
  var code = '' + dropdown_target + '' + 'gotoPrevFrame();\n';
  return code;
};