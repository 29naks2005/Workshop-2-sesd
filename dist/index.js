
const comms = require('commander');
const the_cli = new comms.Command();
the_cli.name("utils")
    .description("Some everyday tools");

the_cli.command('greet <personName>').action((personName) => {
    console.log("Hey there, " + personName + "!");
});

the_cli.command('add <first> <second>').action((first, second) => {
    let result = Number(first) + Number(second);
    console.log(result);
});

the_cli.command('sub <x> <y>').action((x, y) => {
    let diff = Number(x) - Number(y);
    console.log(diff);
});
the_cli.command("multi <foo> <bar>")
    .action((foo, bar) => console.log(Number(foo) * Number(bar)));
the_cli.command('div <n1> <n2>').action((n1, n2) => {
    if (parseFloat(n2) === 0) {
        console.log("bruh you cant divide by zero");
        return;
    }
    console.log(parseFloat(n1) / parseFloat(n2));
});
the_cli.command('mod <n1> <n2>').action((n1, n2) => console.log(Number(n1) % Number(n2)));
the_cli.command('floor <val>').action(val => console.log(Math.floor(Number(val))));
the_cli.command('ceil <val>').action(val => console.log(Math.ceil(Number(val))));
the_cli.command('sqrt <val>').action(val => console.log(Math.sqrt(Number(val))));
the_cli.command('exponential <base> <exp>').action((base, exp) => console.log(Number(base) ** Number(exp)));
the_cli.command('joke').description("Tells a joke").action(async () => {
    let req = await fetch('https://official-joke-api.appspot.com/random_joke');
    let j = await req.json();
    console.log(j.setup);
    setTimeout(() => {
        console.log("... " + j.punchline);
    }, 1200); 
});
the_cli.command('fact').action(async () => {
    const f = await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random');
    const data = await f.json();
    console.log("Did you know? " + data.text);
});
the_cli.command('advice').action(async () => {
    try {
        let r = await fetch('https://api.adviceslip.com/advice');
        let d = await r.json();
        console.log("Here's some advice:", d.slip.advice);
    }
    catch (e) {
        console.log("Error getting advice :/");
    }
});
the_cli.parse();
