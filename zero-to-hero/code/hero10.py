tokens = 524288
batch, length = 64, 1024
for workers in (1, 2, 8):
    per_round = batch * length * workers
    steps, extra = divmod(tokens, per_round)
    assert extra == 0 and steps > 0
    print("Workers", workers, "Passes", steps)
