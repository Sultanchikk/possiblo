set -eu
ffmpeg -loglevel error -y -framerate 60 -i output/%d.jpg -i wind.wav -frames:v 684 -c:v libx264 -preset fast -crf 15 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k Descent-Final.mp4
ffprobe -v error -show_entries stream=nb_frames,duration,width,height Descent-Final.mp4
