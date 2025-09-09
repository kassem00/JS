let x = 10;
const human = {
	name : 'kassem' ,
	age : 21 ,
	intrduce: function (){
	console.log('Hello my name is ' +
	this.name +
	' my age is '+
	this.age+
	" years"
	);
	}
}

human.intrduce()

for(x = 0; x < 10; x++){
setTimeout(() => human.intrduce(), 1000);
}

