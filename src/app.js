function greet(name){
    return `Hello, ${name}!`
    }

    module.export = greet; // Ensure function is exportable
    // If run directlry, print output (useful for debugging)

    if(require.main === module){
        console.log(greet("World"))
    }
    

