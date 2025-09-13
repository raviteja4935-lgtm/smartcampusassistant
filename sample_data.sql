DROP TABLE IF EXISTS schedule;
CREATE TABLE schedule (course TEXT, time TEXT, room TEXT);
INSERT INTO schedule VALUES ("Math 101", "9 AM - 10 AM", "Room A1");
INSERT INTO schedule VALUES ("CS 201", "10 AM - 11 AM", "Room B2");

DROP TABLE IF EXISTS dining;
CREATE TABLE dining (name TEXT, hours TEXT);
INSERT INTO dining VALUES ("Main Cafeteria", "8 AM - 8 PM");
INSERT INTO dining VALUES ("Coffee Hub", "9 AM - 9 PM");

DROP TABLE IF EXISTS library;
CREATE TABLE library (service TEXT, hours TEXT);
INSERT INTO library VALUES ("Book Borrowing", "9 AM - 7 PM");
INSERT INTO library VALUES ("Study Rooms", "24/7");

DROP TABLE IF EXISTS admin;
CREATE TABLE admin (procedure TEXT, contact TEXT);
INSERT INTO admin VALUES ("Fee Payment", "accounts@campus.edu");
INSERT INTO admin VALUES ("ID Card Issue", "admin@campus.edu");
