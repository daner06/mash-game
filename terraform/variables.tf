variable "prefix" {
  description = "Prefix for all resource names"
  type        = string
  default     = "cd"
}

variable "project_name" {
  description = "Project name used in resource naming"
  type        = string
  default     = "mash-game"
}

variable "environment" {
  description = "Environment name"
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "AWS region for deployment"
  type        = string
  default     = "eu-west-2"
}
