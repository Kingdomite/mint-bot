# How to Convert Date/Time to Unix Timestamp

This guide shows you exactly how to convert any date and time to a Unix timestamp for the `START_TIME` setting.

---

## 🎯 Quick Method: Using Online Converter

### Step-by-Step Example: January 15, 2024 at 2:00 PM UTC

**Step 1:** Go to https://www.epochconverter.com/

**Step 2:** You'll see a section called **"Human date to Timestamp"**

**Step 3:** Enter the date and time:
   - **Year:** `2024`
   - **Month:** `01` (January)
   - **Day:** `15`
   - **Hour:** `14` (2:00 PM in 24-hour format)
   - **Minute:** `00`
   - **Second:** `00`
   - **Timezone:** Make sure it's set to **UTC** (this is important!)

**Step 4:** Click the "Convert" button (or press Enter)

**Step 5:** Look for the number under **"Timestamp in seconds"**
   - You'll see: `1705324800`
   - This is your Unix timestamp!

**Step 6:** Copy this number and put it in your `.env` file:
   ```env
   START_TIME=1705324800
   ```

---

## 📅 Time Format Cheat Sheet

### 24-Hour Time Format

Most converters use 24-hour format (military time):
- 1:00 AM = `01:00`
- 2:00 PM = `14:00` (2 + 12 = 14)
- 11:59 PM = `23:59`

**Quick conversion:**
- If it's PM and not 12:00 PM, add 12 to the hour
- 2:00 PM = 2 + 12 = 14:00
- 5:30 PM = 5 + 12 = 17:30

---

## 🌍 Timezone Warning: Use UTC!

**⚠️ IMPORTANT:** Always use UTC timezone for blockchain timestamps!

Why? Because:
- Blockchain uses UTC (Coordinated Universal Time)
- Your local time might be different
- Using the wrong timezone = wrong mint time!

**How to make sure you're using UTC:**
1. Most converters default to UTC
2. Look for a timezone dropdown - select "UTC" or "GMT"
3. If the NFT project says "2:00 PM UTC" - use UTC
4. If they say "2:00 PM EST" - convert it to UTC first

---

## 🔍 Real-World Examples

### Example 1: "Mint starts January 20, 2024 at 8:00 AM UTC"

1. Go to epochconverter.com
2. Enter: `2024-01-20 08:00:00` (UTC)
3. Get: `1705747200`
4. Use in `.env`: `START_TIME=1705747200`

---

### Example 2: "Mint starts February 1, 2024 at 12:00 PM UTC"

1. Go to epochconverter.com
2. Enter: `2024-02-01 12:00:00` (UTC)
3. Get: `1706788800`
4. Use in `.env`: `START_TIME=1706788800`

---

### Example 3: "Mint starts today at 3:30 PM UTC"

1. Go to epochconverter.com
2. Enter today's date with `15:30:00` (UTC)
3. Copy the timestamp
4. Use in `.env`: `START_TIME=[the number you got]`

---

## 🛠️ Alternative Methods

### Method 2: Using Google Search

You can also use Google! Just type:

```
unix timestamp January 15 2024 2:00 PM UTC
```

Google will show you the timestamp directly in the search results.

---

### Method 3: Using Command Line (Advanced)

If you're comfortable with terminal:

**Mac/Linux:**
```bash
date -u -j -f "%Y-%m-%d %H:%M:%S" "2024-01-15 14:00:00" "+%s"
```

**Or use Node.js:**
```bash
node -e "console.log(Math.floor(new Date('2024-01-15T14:00:00Z').getTime()/1000))"
```

But for most people, **the online converter is easiest!**

---

## ✅ Verification: Double-Check Your Timestamp

Before you run the bot, verify your timestamp is correct:

1. Go back to epochconverter.com
2. Enter your timestamp in the **"Timestamp to Human date"** section
3. Make sure it shows the correct date/time
4. This is your double-check!

**Example:**
- You got: `1705324800`
- Enter it in "Timestamp to Human date"
- Should show: `January 15, 2024 14:00:00 UTC`
- ✅ Correct!

---

## 🎯 Quick Reference Table

| Date/Time | Unix Timestamp |
|-----------|---------------|
| January 1, 2024 00:00:00 UTC | `1704067200` |
| January 15, 2024 14:00:00 UTC | `1705324800` |
| February 1, 2024 12:00:00 UTC | `1706788800` |
| March 1, 2024 00:00:00 UTC | `1709251200` |

---

## 💡 Pro Tips

1. **Always use UTC** - Don't use your local timezone
2. **Double-check** - Verify the timestamp converts back to the right time
3. **Be precise** - Include the exact hour and minute
4. **Account for seconds** - Most mints start at :00 seconds, but check the project announcement

---

## ❓ Common Questions

**Q: What if the project doesn't specify UTC?**
A: Most NFT projects use UTC. If they say "EST" or "PST", convert it to UTC first.

**Q: What if I'm not sure about the exact time?**
A: Better to be early! The bot will wait until the exact time anyway.

**Q: Can I use a timestamp from the past?**
A: Yes, but the bot will try to mint immediately (same as START_TIME=0).

**Q: What if the timestamp has decimals?**
A: Unix timestamps for this bot should be whole numbers (no decimals). Just use the number part.

---

**Recommended Website:** https://www.epochconverter.com/

---

**That's it! You now know how to convert any date/time to a Unix timestamp! 🎉**

