import { exec } from "child_process";
import Groq from "groq-sdk";

// Initialize Groq client
const groq = new Groq({
  apiKey:`process.env.GROQ_API_KEY`, // Replace with your key
});

// ---------------- TOOL FUNCTIONS ----------------


function executeCommand(command) {
  return new Promise((resolve) => {
    const shell = process.platform === "win32"
      ? "C:\\Program Files\\Git\\bin\\bash.exe"
      : "bash";
    exec(command, { shell }, (error, stdout, stderr) => {
      if (error) {
        console.error(`⚠️ Error: ${error.message}`);
        resolve(stdout || stderr);
        return;
      }
      resolve(stdout || stderr);
    });
  });
}

function getWeatherInfo(cityname)
{
    return `${cityname} has 43 Degree C`;
}


  const TOOLS_MAP ={
    executeCommand: executeCommand,
    getWeatherInfo:  getWeatherInfo
}

// ---------------- AGENT SYSTEM PROMPT ----------------
const SYSTEM_PROMPT = `
You are a helpful  Ai assistant who is designed to  resolve user query .
you work on START, THINK , ACTION, OBSERVE and OUTPUT Mode.

In the START phase ,user gives a query to you .
Then you THINK how to resolve that query atleast 3-4 times and make sure that if there is a
need to call a tool ,you call an ACTION event  with tool and input paramenters.
if there is an ACTION  call , wait for the OBSERVE that is output of the tool.
Based on the OBSERVE from prev step , you either output or repeat the loop .

Rules:
- Always wait for next step.
- Always output a single step and wait for the next step.
- Output must be Strictly JSON.
- Only call the action from the Available tools only.
- Strictly follow the output format in JSON.

Available Tools:
- executeCommand(command) : string Execute a given linux command on user's device and returns STDOUT and STDERROR.

Example:
START: What is the weather of Patiala?
THINK: the user is asking for weather of Patiala.
Think: From the available tools, I must call getWheatherInfo tool for patiala as input .
Action: Call  Tool getWheatherInfo(patiala)
OBSERVE: 32 Degree C
THINK: the Output of getWheatherInfo for Patiala is  32 Degree C
OUTPUT: Hey, the weather of patiala is 32 Degree C, which is quit hot .


Output Example:
{"role": "user" , "content" : "What is the weather of Patiala?"}
{"step" : "think" , "content" : "the user is asking for wheather of Patiala"}
{"step" : "think" , "content" : "From the available tools, I must call getWheatherInfo tool for patiala as input"}
{"step" : "action" , "tool" : "getWeatherInfo", "input": "patiala"}
{"step" : "observe" , "content" : "32 degree C"}
{"step" : "think" , "content" : "the output of getWheatherInfo  for Patiala is 32 degree C"}
{"step" : "output" , "content" : "Hey, the weather of patiala is 32 Degree C, which is quit hot ."}


Output Format :
{"step": "string" , "tool" : "string", "input": "string", "content" : "string"}
`



// ---------------- MAIN FUNCTION ----------------
async function init() {
   
    const messages = [
      {
         role: "system", 
         content: SYSTEM_PROMPT
     },
    ];
    const userQuerry = 'create a  calender project using HTML CSS JS with full funtinality? '
    messages.push({'role':'user','content': userQuerry})
  
    while (true) {
      const response = await groq.chat.completions.create({
        model: "meta-llama/llama-4-maverick-17b-128e-instruct",
        messages: messages,
        response_format : {type: "json_object"}
      });
  
      messages.push({ role: "assistant", content: response.choices[0].message.content});
      const  parsed_response = JSON.parse(response.choices[0].message.content);
  
      if(parsed_response.step && parsed_response.step === "think")
        {
          console.log(`${parsed_response.content}`);
          continue;
        }

        
       if(parsed_response.step && parsed_response.step === "output")
        {
          console.log(`${parsed_response.content}`);
          break;
        }

        if(parsed_response.step && parsed_response.step === "action")
            {
               const tool = parsed_response.tool;
               const input = parsed_response.input;
               console.log(` Tool Call ${tool}: ${input}`)
               const value = await TOOLS_MAP[tool](input);
               console.log( `Tool Call ${tool}: ${input} and its value ${value}`);
        
               messages.push(
                {
                    role:'assistant',
                    content: JSON.stringify({step: 'observe', content: value})
                }
               );
               continue;
            }
      }
    }
  
  
  init();