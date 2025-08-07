Yenziwe Zondi 

ST10480778 

ICE Task 2 

 

 

 

 

 

 

The guessing game has been designed as a basic interactive mobile application to help users practice logical reasoning and numerical prediction. The idea was to randomly select a number between 1 and 50 and allow users to guess the number, with feedback being provided in real time after each try. I started by outlining the game logic in pseudocode, then gradually adding React Native components like Text Input, Touchable Highlight, and Notification. The first challenge was to translate logic from pseudocode to event-driven components and to manage the application's state correctly. 

 

During development, I learned a lot about: 

 Managing user input and application state using the React Native UseState Hook. Connecting OnPress events to constants-based functions. This project has allowed me to solidify the fundamentals of React Native and to see more clearly how data is moved in the application with the state. (non-numeric or remote input) displaying feedback using the Alerts component. Organizing mobile layouts in React Native with Flexbox. 

One of my first concerns was how to handle user input from Text Input, because it comes as a string. I had to crunch it into a whole number and verify the value before I could compare it to a random number. I also wanted to make sure that my alarms displayed dynamically, which led to a change in the way I used string interpolation, using backslashes (`) instead of single quotes (\'). Another problem was that I accidentally placed the return statement outside of the main application function. 

The project has independently promoted greater understanding of the complexity of planning and debugging. I had to consider both user experience and application logic, which improved my problem-solving skills and strengthened my self-confidence as a developer. In the future, I would: Plan layout and logic in a modular way. Add additional features such as a scoreboard, playback button, or advanced prediction. 

 
