# Auto Coursera v6.9

<p align="center"><a target="_blank" rel="noreferrer noopener"><img width="75%" alt="Auto Coursera extension" src="/banner.png"></a></p>
<p align="center">Designed and maintained by <strong>Technical Monish</strong>.</p>
<p align="center">Auto Coursera <strong>saves time</strong> while progressing through eligible <strong>Coursera course content</strong>.</p>
<br/>
<p align="center"><a rel="noreferrer noopener" href="https://chromewebstore.google.com/detail/neoexamshield/deojfdehldjjfmcjcfaojgaibalafifc"><img alt="Chrome Web Store" src="https://img.shields.io/badge/Chrome-141e24.svg?&style=for-the-badge&logo=google-chrome&logoColor=white"></a>
<a rel="noreferrer noopener"><img alt="Opera Add-ons" src="https://img.shields.io/badge/Opera-141e24.svg?&style=for-the-badge&logo=opera&logoColor=white"></a>
<a rel="noreferrer noopener"><img alt="Brave Add-ons" src="https://img.shields.io/badge/Brave-141e24.svg?&style=for-the-badge&logo=brave&logoColor=white"></a>
<a rel="noreferrer noopener"><img alt="Edge Addons" src="https://img.shields.io/badge/Edge-141e24.svg?&style=for-the-badge&logo=microsoft-edge&logoColor=white"></a>
<a el="noreferrer noopener"><img alt="Thunderbird" src="https://img.shields.io/badge/Thunderbird-141e24.svg?&style=for-the-badge&logo=thunderbird&logoColor=white"></a>

<h2 align="center">Auto Coursera v6.9</h2>
<br/>
<p align="center">Complete Coursera courses in just <strong>one click</strong>. Now there is no need to waste your valuable time watching those unnecessary videos and attempting quizzes.</p>
<br/>    



> [!CAUTION]
> This project is intended for educational purposes only. The author does not condone or support any cheating in any kind of course or certification and is not responsible for any misuse. This is purely a hobby project meant for experimentation and learning.



## ✨ Main Features

- **Bypass lectures** - Mark all the video lectures as done (May not work on new courses)
- **Bypass discussions** - Mark all discussions as done. 
- **Bypass readings** - Mark all the reading material as done.
- **Auto Quiz** - Automatically attempt quiz questions using Amazon Bedrock
- **AI Answers** - Solve quiz questions with a selected Bedrock model
- **Amazon Bedrock support** - Uses the Bedrock Converse API in `us-east-1`
- **Custom API key** - Uses your own Amazon Bedrock API key


## ℹ️ How to install?
1. Clone or download this repository.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select this repository folder.
4. Open the extension popup, choose a Bedrock model, and save an API key created in `us-east-1`.


> [!NOTE]
> The quiz solver uses only AWS-owned Amazon Nova models through the Bedrock Converse API: Nova Premier, Nova Pro, and Nova 2 Lite.



## 🧑‍💻 Usage
When on the course page, where all the modules are shown in the left sidebar. Click 'Bypass course' and wait for the extension to complete the course. After that, reload the page.

Similarly, while on the quiz (opened) you can click 'Solve Quiz' button to automatically select the correct option. NOTE, this only works only and only on single choice questions (MCQ)


## 🔑 Getting an Amazon Bedrock API key
1. Open the [Amazon Bedrock console](https://console.aws.amazon.com/bedrock) and select the **US East (N. Virginia) — us-east-1** Region.
2. Select **API keys** in the left navigation.
3. Generate a short-term key, or a long-term key for development.
4. Copy the key. AWS displays it only once.
5. Paste the key into the extension and click **Save**. Saving also tests the selected model.

> [!WARNING]
> The extension stores the key in Chrome local extension storage. AWS recommends long-term Bedrock API keys only for exploration and development. Prefer a short-term key when possible, and do not share or commit a key.

## Support
Auto Coursera v6.9 is designed and maintained by **Technical Monish**. If the project helps you, consider starring the repository and watching it for updates.

[![Readme Quotes](https://quotes-github-readme.vercel.app/api?type=horizontal&theme=dracula)](https://github.com/piyushsuthar/github-readme-quotes)


![water](https://raw.githubusercontent.com/mayhemantt/mayhemantt/Update/svg/Bottom.svg)
