/* fetch API  =>
    Fetch API helps JavaScript communicate with a server to get or send data.

There are four main steps:
1. Request: JavaScript sends a request to the server.
2. Processing: The server processes the request.
3. Response: The server sends back the response.
4. Display: JavaScript converts the response into JSON and displays the data.

=============================  NOTED :-  ===========================================================
 => A fetch request only only reject when a netweork error is encountered 
 (e.g. server is down, no internet connection, etc.).
=>  A fetch() promises  does not reject on HTTP error(404, 500, etc.) instead, it will resolve normally
(with ok status set to false), and it is up to the code to check the Response.ok 
and handle it accordingly.
=====================================================================================================



*/