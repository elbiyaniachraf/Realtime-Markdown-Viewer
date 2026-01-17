// server.js

var express = require('express');
var app = express();
var { spawn } = require('child_process');

// set the view engine to ejs
app.set('view engine', 'jade');

// public folder to store assets
app.use(express.static(__dirname + '/public'));

// routes for app
app.get('/', function(req, res) {
  res.render('pad');
});

// listen on port 8000 (for localhost) or the port defined for heroku
var port = process.env.PORT || 8000;
app.listen(port, function() {
  console.log('Server is running on http://localhost:' + port);
  // Open browser
  var platform = process.platform;
  var cmd;
  var args = [];
  
  if (platform === 'win32') {
    cmd = 'cmd';
    args = ['/c', 'start', 'http://localhost:' + port];
  } else if (platform === 'darwin') {
    cmd = 'open';
    args = ['http://localhost:' + port];
  } else {
    cmd = 'xdg-open';
    args = ['http://localhost:' + port];
  }
  
  spawn(cmd, args, { detached: true, stdio: 'ignore' }).unref();
});

