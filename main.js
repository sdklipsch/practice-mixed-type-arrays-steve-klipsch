let profile = ["Steve", 39, {"Status": "Active"}, {"Location": "St. Charles"}, ["Video Games", "Running"]];

console.log(`User: ${profile[0]} and one of his hobbies is ${profile[4][1]}`);

profile[1] = 21;
profile[4][2] = "Golfing";

console.log(profile);