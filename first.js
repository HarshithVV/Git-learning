// Install GIT Graph
// all nodes are inter dependent
const name = "Harshith";
const age = 20;
const balance = 300;

const account = 230;

// when you commit so many times it creates a master branch
// head points to latest commit
// if you want to go back just make the head move to previous branch
// git log --oneline => shows the head and other nodes
// git reset --hard id - will take head to previous commit
// to delete any specific commit - git revert id - then git add . - then git revert --continue (first you need to resolve merge conflict)

// Concept of branch
// 1)Master branch - you already know
// 2)Creating separate branches and merging with master branch

// How to create branch - git checkout -b "feature"
console.log("This applies on new branch called feature");
console.log("Lets check");
//Head always points to the branch you are in
// git branch - will tell you which branch you are in
