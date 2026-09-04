---
title: "Ivanti Ticket Report Tool"
description: "Data visualisation and reporting tool to be used with Ivanti ticketing system"
pubDate: "Aug 28 2025"
kind: "tool"
tags: ["Python", "Tkinter", "Reporting"]
heroImage: "/ivanti-ticket-report-tool.jpg"
---

A simple Python Tkinter application for visualizing and analyzing ticket data from CSV files. The tool provides several output methods for quick insights and custom graphing, including ticket age analysis and owner activity over time.

## Features

- **Custom Graph:**  
  Plot counts of any column (e.g., Owner, Status, Category) with line series for another column.

- **Average Ticket Age:**  
  Bar chart of each owner and the average age (in days) of their tickets, based on the "Created On" date.

- **Average Ticket Modified:**  
  Bar chart of each owner and the average age (in days) since their tickets were last modified, based on the "Modified On" date.

- **Owner Last Modified:**  
  Select an owner and group their ticket modifications by day, week, or month, visualized as a bar chart.

- **Export Oldest Tickets:**  
Generate a CSV of tickets older than, or modified before a specified date. This new CSV can then be input to visualise data.

## Usage

1. **Install requirements:**
   ```
   pip install matplotlib
   ```

2. **Run the tool:**
   ```
   python TicketReport.py
   ```

3. **Load your CSV file:**
   - Click "Open a file" and select your ticket CSV file.
   - The CSV should have columns like `Owner`, `Created On`, `Modified On`, etc.

4. **Choose an output method:**
   - Use the "Output Method" dropdown to select the type of analysis or graph you want.

5. **Configure options:**
   - For "Custom Graph", select X Axis and Line Series columns.
   - For "Owner Last Modified", select an owner and date grouping (Daily, Weekly, Monthly).

6. **Run the analysis:**
   - Click "Run tool" to generate the plot.

## CSV Requirements

- The CSV must have a header row.
- For ticket age features, columns named `Owner`, `Created On`, and/or `Modified On` are required.
- Date columns must be in the format: `M/D/YYYY H:MM` (e.g., `8/26/2025 14:48`).

## Example Columns

```
Incident, Status, Customer, Department, Summary, Description, Resolution, Service, Category, Subcategory, Team, Owner, Source, Created On, Modified On, Resolved On, ...
```

## Screenshots

<img width="1536" height="1024" alt="The Ivanti Ticket Report Tool interface, showing ticket age analysis and owner activity charts" src="/ivanti-ticket-report-tool.jpg">


## License

MIT License

---

**Developed for quick ticket data analysis and visualisation**
