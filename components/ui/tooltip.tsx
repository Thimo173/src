import React from "react";

export const TooltipProvider = ({ children }: { children: React.ReactNode }) => <div>{children}</div>;

export const Tooltip = ({ children }: { children: React.ReactNode }) => <div>{children}</div>;

export const TooltipTrigger = (props: React.HTMLAttributes<HTMLDivElement>) => <div {...props} />;

export const TooltipContent = (props: React.HTMLAttributes<HTMLDivElement>) => <div {...props} />;