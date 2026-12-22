import { useState } from "react";
import { createRoot } from "react-dom/client";
import tailwind from "tailwindcss";
import { Root } from "@radix-ui/react-dialog";
import { Button } from "@mui/material";
import styled from "styled-components";
import { css } from "@emotion/css";
import { Menu } from "@headlessui/react";
import { Table } from "antd";

export const kits = [
  useState,
  createRoot,
  tailwind,
  Root,
  Button,
  styled,
  css,
  Menu,
  Table,
];
