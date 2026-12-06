#!/bin/bash
# Makes a dated archive of ~/playground/notes (see Lesson 12).
tar -czf "$HOME/playground/notes-$(date +%F).tar.gz" -C "$HOME/playground" notes
echo "Backup written."
