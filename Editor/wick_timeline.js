Blockly.defineBlocksWithJsonArray([
{
  "type": "wick_play_project",
  "message0": "play project timeline %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Starts the project's timeline.",
  "helpUrl": "",
  "inputsInline": false
},{
  "type": "wick_play_object",
  "message0": "play object timeline %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Starts the current object's timeline.",
  "helpUrl": "",
  "inputsInline": false
},{
  "type": "wick_stop_project",
  "message0": "stop project timeline %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Stops the project's timeline.",
  "helpUrl": "",
  "inputsInline": false
},{
  "type": "wick_stop_object",
  "message0": "stop object timeline %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Stops the current object's timeline.",
  "helpUrl": "",
  "inputsInline": false
},{
  "type": "wick_go_play_project",
  "message0": "go to project frame %1 and play",
  "args0": [
     {
      "type": "input_value",
      "name": "frame",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Steps to a project's specific frame, then starts its timeline.",
  "helpUrl": "",
  "inputsInline": true
},{
  "type": "wick_go_play_object",
  "message0": "go to object frame %1 and play",
  "args0": [
     {
      "type": "input_value",
      "name": "frame",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Steps to the current object's specific frame, then starts its timeline.",
  "helpUrl": "",
  "inputsInline": true
},{
  "type": "wick_go_stop_project",
  "message0": "go to project frame %1 and stop",
  "args0": [
     {
      "type": "input_value",
      "name": "frame",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Steps to a project's specific frame, then stops its timeline.",
  "helpUrl": "",
  "inputsInline": true
},{
  "type": "wick_go_stop_object",
  "message0": "go to object frame %1 and stop",
  "args0": [
     {
      "type": "input_value",
      "name": "frame",
      "check": "Number"
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Steps to the current object's specific frame, then stops its timeline.",
  "helpUrl": "",
  "inputsInline": true
},{
  "type": "wick_nextframe_project",
  "message0": "go to next project frame %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Moves the playhead to the project's next frame.",
  "helpUrl": "",
  "inputsInline": false
},{
  "type": "wick_nextframe_object",
  "message0": "go to next object frame %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Moves the playhead to the current object's next frame.",
  "helpUrl": "",
  "inputsInline": false
},{
  "type": "wick_prevframe_project",
  "message0": "go to previous project frame %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Moves the playhead to the project's previous frame.",
  "helpUrl": "",
  "inputsInline": false
},{
  "type": "wick_prevframe_object",
  "message0": "go to previous object frame %1",
  "args0": [
    {
      "type": "input_dummy",
      "name": ""
    }
  ],
  "previousStatement": null,
  "nextStatement": null,
  "colour": 0,
  "tooltip": "Moves the playhead to the current object's previous frame.",
  "helpUrl": "",
  "inputsInline": false
}
]);
Blockly.JavaScript['wick_play_project'] = function(block) {
  var code = 'project.play();\n';
  return code;
};
Blockly.JavaScript['wick_play_object'] = function(block) {
  var code = 'this.play();\n';
  return code;
};
Blockly.JavaScript['wick_stop_project'] = function(block) {
  var code = 'project.stop();\n';
  return code;
};
Blockly.JavaScript['wick_stop_object'] = function(block) {
  var code = 'this.stop();\n';
  return code;
};
Blockly.JavaScript['wick_go_play_project'] = function(block) {
  var project_go_play_frame = Blockly.JavaScript.valueToCode(block, 'frame', javascript.Order.ATOMIC);
  var code = 'project.gotoAndPlay(' + project_go_play_frame + ');\n';
  return code;
};
Blockly.JavaScript['wick_go_play_object'] = function(block) {
  var object_go_play_frame = Blockly.JavaScript.valueToCode(block, 'frame', javascript.Order.ATOMIC);
  var code = 'this.gotoAndPlay(' + object_go_play_frame + ');\n';
  return code;
};
Blockly.JavaScript['wick_go_stop_project'] = function(block) {
  var project_go_stop_frame = Blockly.JavaScript.valueToCode(block, 'frame', javascript.Order.ATOMIC);
  var code = 'project.gotoAndStop(' + project_go_stop_frame + ');\n';
  return code;
};
Blockly.JavaScript['wick_go_stop_object'] = function(block) {
  var object_go_stop_frame = Blockly.JavaScript.valueToCode(block, 'frame', javascript.Order.ATOMIC);
  var code = 'this.gotoAndStop(' + object_go_stop_frame + ');\n';
  return code;
};
Blockly.JavaScript['wick_nextframe_project'] = function(block) {
  var code = 'project.gotoPrevFrame();\n';
  return code;
};
Blockly.JavaScript['wick_nextframe_object'] = function(block) {
  var code = 'this.gotoPrevFrame();\n';
  return code;
};
Blockly.JavaScript['wick_prevframe_project'] = function(block) {
  var code = 'project.gotoPrevFrame();\n';
  return code;
};
Blockly.JavaScript['wick_prevframe_object'] = function(block) {
  var code = 'this.gotoPrevFrame();\n';
  return code;
};