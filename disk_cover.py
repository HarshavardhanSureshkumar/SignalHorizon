import math
import matplotlib.pyplot as plt

def get_candidate_centers(houses, R):
    centers = []
    n = len(houses)
    for h in houses:
        centers.append(h)
    for i in range(n):
        for j in range(i + 1, n):
            x1, y1 = houses[i]
            x2, y2 = houses[j]
            d = math.hypot(x2 - x1, y2 - y1)
            if 0 < d <= 2 * R:
                mx, my = (x1 + x2) / 2, (y1 + y2) / 2
                h_dist = math.sqrt(max(0, R**2 - (d / 2)**2))
                dx, dy = (x2 - x1) / d, (y2 - y1) / d
                nx, ny = -dy, dx 
                centers.append((mx + h_dist * nx, my + h_dist * ny))
                centers.append((mx - h_dist * nx, my - h_dist * ny))
    return centers

def solve_tower_placement(houses, R):
    candidates = get_candidate_centers(houses, R)
    coverage_map = []
    for c in candidates:
        covered = {i for i, h in enumerate(houses) if math.hypot(c[0]-h[0], c[1]-h[1]) <= R + 1e-7}
        coverage_map.append({'center': c, 'covered': covered})
    uncovered = set(range(len(houses)))
    selected_towers = []
    while uncovered:
        best_candidate = max(coverage_map, key=lambda x: len(x['covered'] & uncovered))
        selected_towers.append(best_candidate['center'])
        uncovered -= best_candidate['covered']
    return selected_towers

def main():
    print("--- Cellular Tower Placement Optimizer ---")
    # New Unit Selection Feature
    unit = input("Enter the unit of measurement (e.g., km, m, miles): ").strip()
    
    try:
        R = float(input(f"Enter the Tower Transmission Radius (R in {unit}): "))
        N = int(input("Enter the number of houses (N): "))
        
        houses = []
        for i in range(N):
            coord_input = input(f"Enter coordinates for House {i+1} (x, y) in {unit}: ")
            x, y = map(float, coord_input.replace(',', ' ').split())
            houses.append((x, y))

        towers = solve_tower_placement(houses, R)

        print(f"\nOptimization Results:")
        print(f"Total Towers Required: {len(towers)}")
        for i, (tx, ty) in enumerate(towers):
            print(f"Tower {i+1} at: ({tx:.2f}, {ty:.2f})")

        # Enhanced Visualization
        fig, ax = plt.subplots(figsize=(10, 8))
        for tx, ty in towers:
            ax.add_patch(plt.Circle((tx, ty), R, color='skyblue', alpha=0.3, label='Signal Range' if tx == towers[0][0] else ""))
        
        txs, tys = zip(*towers) if towers else ([], [])
        hxs, hys = zip(*houses)
        
        ax.scatter(txs, tys, color='blue', marker='^', s=100, label='Cell Towers', zorder=5)
        ax.scatter(hxs, hys, color='red', s=60, label='Houses', zorder=10)
        
        # Adding labels for coordinates on the graph
        for i, (hx, hy) in enumerate(houses):
            ax.text(hx, hy, f" H{i+1}", fontsize=9, verticalalignment='bottom')

        plt.axis('equal')
        plt.grid(True, linestyle='--', alpha=0.6)
        plt.xlabel(f"X-Coordinate ({unit})")
        plt.ylabel(f"Y-Coordinate ({unit})")
        plt.title(f"Network Infrastructure Optimization\nCoverage for {N} Houses with R = {R}{unit}")
        plt.legend(loc='upper right')
        plt.show()

    except ValueError:
        print("Error: Please enter valid numerical values.")

if __name__ == "__main__":
    main()