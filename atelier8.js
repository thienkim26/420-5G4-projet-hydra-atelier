// Lien ou j'ai fait le test :
// https://hydra.ojack.xyz/?code=czAuaW5pdENhbSgpJTNCJTBBJTBBc3JjKHMwKSUwQSUyMCUyMC5waXhlbGF0ZSg3NSUyQyUyMDc1KSUwQSUyMCUyMC5jb2xvcmFtYSgwLjYpJTBBJTIwJTIwLmJsZW5kKCUwQSUyMCUyMCUyMCUyMG9zYygyMCUyQyUyMDAuMSUyQyUyMDcpLm1vZHVsYXRlKG5vaXNlKDkpJTJDJTIwKCklMjAlM0QlM0UlMjBhLmZmdCU1QjAlNUQpJTJDJTBBJTIwJTIwJTIwJTIwMC4zJTBBJTIwJTIwKSUwQSUyMCUyMC5vdXQobzApJTNCJTBB

osc(20, 0.1, 1)
  .modulate(noise(3), () => a.fft[0])
  .out(o0);
