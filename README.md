# ⚽ Football Team Shuffler

A simple web app that takes a list of player names and randomly divides them into teams of **4 players each**.  
Built with **HTML, CSS, and JavaScript**.

---

## 📂 Project Structure

---

## 🚀 Features
- Enter player names **comma-separated** or **one per line**.
- Randomly shuffle all players using **Fisher-Yates shuffle**.
- Automatically creates as many teams as needed.
- Each team has **up to 4 players**.
- Displays number of players and teams created.
- Includes a **Clear button** to reset the form.

---

## 🛠️ How to Use
1. Clone or download this repository.
2. Open `index.html` in a web browser (no server required).
3. Paste player names into the textarea (either comma-separated or each on a new line).
4. Click **"Shuffle into Teams"**.
5. Teams will be generated and displayed below.
6. Use **Clear** to reset input and results.

---

## 📸 Example

### Input:

### Output (example shuffle):
- Team 1 (4): Jeje, Michael, Jackson, Dhfu  
- Team 2 (4): Kegi, Damas, Jdie, Djdje  
- Team 3 (4): Dan, Asns, Dend, Sdjeo  

(Each shuffle will produce different random teams.)

---

## 💡 Notes
- If the total number of players isn’t divisible by 4, the last team may have fewer than 4 players.
- You can adjust the team size by changing this line in `script.js`:

```js
const teams = createTeams(shuffled, 4); // 4 players per team
