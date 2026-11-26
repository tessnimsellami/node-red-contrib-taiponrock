module.exports = function(RED) {
  function TessnimNode(config) {
    RED.nodes.createNode(this, config);
    var node = this;
    node.on('input', function(msg) {
      msg.payload = "Tessnim";
      node.send(msg);
    });
  }
  RED.nodes.registerType("tessnim", TessnimNode);
}