#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

void show(const vector<int>& nums){
    for(int x:nums) cout << x << " ";
    cout << "\n";
}
int main(){
    // Vertices A through F use indices 0 through 5.
    vector<array<int,3>> edges{{0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,3,8},{2,4,10},{3,4,2},{3,5,6},{4,5,3}};
    vector<vector<int>> d(6,vector<int>(6,1000000));
    for(int i=0;i<6;++i) d[i][i]=0;
    for(auto [u,v,w]:edges) d[u][v]=d[v][u]=w;
    for(int k=0;k<6;++k)
        for(int i=0;i<6;++i)
            for(int j=0;j<6;++j)
                d[i][j]=min(d[i][j],d[i][k]+d[k][j]);
    for(auto row:d) show(row);
}
