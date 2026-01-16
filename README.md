Reflection Questions
Why is it beneficial to separate your routes, models, and database connection into different directories?
What is the difference between PUT and PATCH HTTP methods, and which one does your PUT /:id endpoint more closely resemble?
In the DELETE route, what is a good practice for the response you send back to the client after a successful deletion? Should you send the deleted object, a simple success message, or something else? Why?

1. Seperating everything helps to make sure that each file does only one thing and you can more easily fix things or troubleshoot when things go wrong. It also makes things more modular and resueable. 

2. Put creates a new object that needs everything in it so if you try to make a partial object it will kick it back, Patch will partially update and modify only the parts that are requested. The put in my lab is more like patch because it returns only the parts provided instead of the full object everytime

3. Returning a conformation message is good because it keeps the code readable also if something important is whats deleted it doesnt get reposted in your terminal potentially showing that sensitive info to other users. 
