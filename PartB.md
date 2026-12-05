# Part B: Where Should the Cafe Keep Its Data?

---

## Q4: Know Your Databases

| | **AsyncStorage** | **SQLite (expo-sqlite)** | **Supabase** | **Firebase Firestore** |
|---|---|---|---|---|
| **Docs link** | https://docs.expo.dev/versions/latest/sdk/async-storage/ | https://docs.expo.dev/versions/latest/sdk/sqlite/ | https://supabase.com/docs/guides/database/overview | https://firebase.google.com/docs/firestore |
| **Storage structure** | NoSQL, key-value pairs | SQL, tabular rows | SQL, tabular (Postgres) | NoSQL, documents & collections |
| **Data it handles best** | Simple, flexible values | Structured, relational data | Structured, relational data | Flexible, nested objects |
| **Offline support** | Yes, always offline | Yes, always offline | No, needs internet | Yes, built-in offline cache |
| **Ideal use case** | Small settings, tokens | Local structured queries | Backend with SQL queries | Real-time syncing apps |
| **Scalability** | Low, phone only | Low, phone only | High, cloud Postgres | High, auto cloud scale |
