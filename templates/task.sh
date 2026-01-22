for framework in express vanilla; do
  for lang in js ts; do
    for realtime in 'no-ws' 'socket.io' webrtc websockets; do
      for template in advanced minimal standard; do
        cd "$framework/$lang/$realtime/$template"
        touch README.md
        echo "Framework: $framework | Language: $lang | Realtime: $realtime | Template: $template" > README.md
        cd ../../../../
      done
    done
  done
done
