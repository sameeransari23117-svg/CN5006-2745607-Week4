
var express=require("express")
var fs= require("fs")
var app=express()
// add middle ware function for body parsing
var bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));
app.get('/',function(req,res){
res.send("hello it is my first express application")
})
app.get('/about',function(req,res)
{ res.send("This is basic express application ")
})
app.get('/users/:userId/books/:bookId', function (req, res) { res.send(req.params)
})
app.listen(5000,function(){console.log("server is running on port 5000")})
app.get('/GetStudentid/:id', (req, res) => {
    const fs = require('fs');
    fs.readFile(__dirname + "/Student.json", 'utf8', (err, data) => {
        if (err) throw err;
        const students = JSON.parse(data);
        const student = students["Student" + req.params.id];
        if (student) {
            res.json(student);
        } else {
            res.json({ 'status': false, 'message': 'Student not found' });
        }
    });
});
app.get('/studentinfo',function(req,res)
{
res.sendFile('StudentInfo.html', { root: __dirname });
})
app.post('/submit-data', function (req, res) {
    var name = req.body.firstName + ' ' + req.body.lastName;
    var ageGender = req.body.myAge + ' Gender: ' + req.body.gender;
    var qual = 'Qualification: ' + req.body.Qual;

    res.send({
        status: true,
        message: 'Form Details',
        data: {
            name: name,
            age: ageGender,
            Qualification: qual
        }
    });
}); // <-- Make sure this closing brace and parenthesis exist
