# Instructions how to deploy Arti chatbot for a new customer

This instruction is a working version, not finished yet!

## 1. Clone the repository (do not fork!)

## 2. Create a separate API key for the deployment (as default use OpenAI key)

## 3. Customize code in the cloned repo

Update:
- system prompt 
- start message
- end message
- legal info
- chatbot name
- UI configuration: chatbot logo, icon, colors
- TODO: other config settings?

Commit chages

Do it only for target language!



## 4. Deploy on Netlify

Connect the new repo with Netlify.
Deploy with settings:
- website name: <deployment_name>-arti.netlify.app
- custom execution command?

Set up environment variables in Netlify project config (TODO: add list)
Integrate first with testing playground:

Redeploy with new settings.

## 4. Test on testing playground

Evaluate using a standard set of 10 prompts

## 5. Optional - deploy in target customer domain

Evaluate if it is working.

## 6. Commit changes in the new repo

