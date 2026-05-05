"use client";
import { masters, bachelors } from "@/data/education";
import Modal from "@/utils/modal";
import { Button, Divider, Typography } from "@mui/material";
import React from "react";

export default function Education() {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleOpen}>Education</Button>
      <Modal open={open} onClose={handleClose}>
        <Typography>College Name: {masters.mastersCollegeName}</Typography>
        <Typography>Major: {masters.mastersMajor}</Typography>
        <Typography>Minors: {masters.mastersMinor}</Typography>
        <Typography>Title: {masters.mastersDegreeTitle}</Typography>
        <Typography>
          Start Date:{" "}
          {masters.mastersStartDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
          })}
        </Typography>
        <Typography>
          End Date:{" "}
          {masters.mastersEndDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
          })}
        </Typography>
        <Typography>Clubs: {masters.mastersClubs}</Typography>
        <Typography>Location: {masters.mastersLocation}</Typography>
        Courses:
        <ul style={{ paddingLeft: "1.5rem" }}>
          {masters.mastersCourses.courses.map((value, index) => (
            <li key={index}>{value}</li>
          ))}
        </ul>
        <Divider component="li" />
        <Typography>College Name: {bachelors.bachelorsCollegeName}</Typography>
        <Typography>Major: {bachelors.bachelorsMajor}</Typography>
        <Typography>Title: {bachelors.bachelorsDegreeTitle}</Typography>
        <Typography>
          Start Date:{" "}
          {bachelors.bachelorsStartDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
          })}
        </Typography>
        <Typography>
          End Date:{" "}
          {bachelors.bachelorsEndDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
          })}
        </Typography>
        <Typography>Location: {bachelors.bachelorsLocation}</Typography>
        Courses:
        <ul style={{ paddingLeft: "1.5rem" }}>
          {bachelors.bachelorsCourses.courses.map((value, index) => (
            <li key={index}>{value}</li>
          ))}
        </ul>
      </Modal>
    </div>
  );
}
