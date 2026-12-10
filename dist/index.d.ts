#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { MashangRadarClient } from "./client.js";
export declare function createRadarMcpServer(client?: MashangRadarClient): McpServer;
